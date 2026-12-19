// The /design-partners project form: validation in the lead handler, what lands in the CRM, and what converting it makes.
// node --test tests/design-partner-lead.test.mjs
import assert from "node:assert/strict";
import { readFile, mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { build } from "esbuild";

const root = resolve(import.meta.dirname, "..");
const out = join(await mkdtemp(join(tmpdir(), "lead-test-")), "lead.mjs");
await build({ stdin: { contents: 'export * from "./worker/lead.ts"; export * from "./worker/crm/api.ts";', resolveDir: root, loader: "ts" }, bundle: true, format: "esm", platform: "node", outfile: out, logLevel: "error" });
const { handleLead, handleCrmApi } = await import(out);

// D1-shaped wrapper around node:sqlite.
function d1(sqlite) {
  const statement = (sql, values = []) => ({
    bind: (...next) => statement(sql, next),
    all: async () => ({ results: sqlite.prepare(sql).all(...values) }),
    first: async () => sqlite.prepare(sql).get(...values) ?? null,
    run: async () => { const r = sqlite.prepare(sql).run(...values); return { meta: { last_row_id: Number(r.lastInsertRowid), changes: r.changes } }; },
  });
  return { prepare: sql => statement(sql), batch: async list => Promise.all(list.map(s => s.run())) };
}

async function freshDb() {
  const sqlite = new DatabaseSync(":memory:");
  sqlite.exec("PRAGMA foreign_keys = ON;");
  sqlite.exec(await readFile(join(root, "migrations/0001_crm_schema.sql"), "utf8"));
  return { sqlite, db: d1(sqlite) };
}

const good = {
  form: "design-partner",
  company: "Gulf Shore Builders", role: "Custom home builder", name: "Sam Rivera", email: "sam@gulfshore.example", phone: "(941) 555-0188",
  companySite: "gulfshore.example", project: "Lakewood Ranch", projectType: "Custom home", homeSize: "4,000–7,000 sq. ft.",
  stage: "Construction drawings complete", roughIn: "March 2027", investment: "Allowance is being developed", considering: "Yes",
  notes: "Lutron throughout, shades in the great room.", acknowledged: "yes",
  utmSource: "builder-email", utmMedium: "email", utmCampaign: "design-partners", utmContent: "email-1",
};

function submit(db, fields = good, systems = ["Lighting control", "Motorized shades"], plan) {
  const body = new FormData();
  for (const [name, value] of Object.entries(fields)) if (value !== undefined) body.set(name, value);
  for (const system of systems) body.append("systems", system);
  if (plan) body.set("plans", plan);
  return handleLead(new Request("https://x.test/api/lead", { method: "POST", body }), { CRM_DB: db });
}

const leads = sqlite => sqlite.prepare("SELECT * FROM leads ORDER BY id").all();

test("a complete project is saved to the CRM under its own form, with every answer and the campaign source", async () => {
  const { sqlite, db } = await freshDb();
  const response = await submit(db);
  assert.equal(response.status, 200);
  const [lead] = leads(sqlite);
  assert.equal(lead.source, "design-partner");
  assert.equal(lead.city, "Lakewood Ranch", "project city or community fills the CRM city column");
  assert.match(lead.summary, /Custom home · Construction drawings complete · Lighting control, Motorized shades · Yes/);
  const details = JSON.parse(lead.details);
  assert.equal(details.systems, "Lighting control, Motorized shades");
  assert.equal(details.investment, "Allowance is being developed");
  assert.equal(details.companySite, "gulfshore.example");
  assert.equal(details.utmCampaign, "design-partners");
  assert.equal(details.acknowledged, "yes");
});

test("a company website does not trip the spam honeypot, but a filled honeypot is dropped", async () => {
  const { sqlite, db } = await freshDb();
  assert.equal((await submit(db)).status, 200);
  assert.equal(leads(sqlite).length, 1);
  const spam = await submit(db, { ...good, website: "http://spam.example" });
  assert.equal(spam.status, 200);
  assert.equal(leads(sqlite).length, 1, "nothing saved for the bot");
});

test("missing systems, an unlisted answer or no acknowledgement is refused and nothing is saved", async () => {
  const { sqlite, db } = await freshDb();
  const noSystems = await submit(db, good, []);
  assert.equal(noSystems.status, 400);
  assert.deepEqual((await noSystems.json()).fields, ["systems"]);

  const unlisted = await submit(db, { ...good, stage: "Whatever I typed" });
  assert.equal(unlisted.status, 400);
  assert.deepEqual((await unlisted.json()).fields, ["stage"]);

  const wrongSystem = await submit(db, good, ["Hot tubs"]);
  assert.equal(wrongSystem.status, 400);

  const noAck = await submit(db, { ...good, acknowledged: undefined });
  assert.equal(noAck.status, 400);
  assert.deepEqual((await noAck.json()).fields, ["acknowledged"]);

  const noRoughIn = await submit(db, { ...good, roughIn: "" });
  assert.equal(noRoughIn.status, 400);
  assert.equal(leads(sqlite).length, 0);
});

test("optional answers can be left blank, and campaign values are kept to one short line", async () => {
  const { sqlite, db } = await freshDb();
  const response = await submit(db, { ...good, homeSize: "", companySite: "", notes: "", utmSource: "a\r\nNotes: injected".padEnd(200, "x") });
  assert.equal(response.status, 200);
  const details = JSON.parse(leads(sqlite)[0].details);
  assert.equal(details.homeSize, "");
  assert.equal(details.utmSource.includes("\n"), false);
  assert.equal(details.utmSource.length <= 80, true);
});

test("converting the lead makes a commercial customer from the design-partner form and keeps the systems on the job", async () => {
  const { db } = await freshDb();
  await submit(db);
  const call = async (method, path, body) => {
    const response = await handleCrmApi(new Request(`https://x.test/api/crm/${path}`, { method, headers: { "content-type": "application/json" }, body: body ? JSON.stringify(body) : undefined }), db, { today: "2026-12-17" });
    return { status: response.status, body: await response.json() };
  };
  const inbox = await call("GET", "leads");
  const converted = await call("POST", `leads/${inbox.body.leads[0].id}/convert`, {});
  assert.equal(converted.status, 200);
  const detail = (await call("GET", `customers/${converted.body.customerId}`)).body;
  assert.equal(detail.customer.type, "commercial");
  assert.equal(detail.customer.source, "Website design-partner form");
  assert.equal(detail.customer.company, "Gulf Shore Builders");
  assert.equal(detail.jobs[0].trade, "Lighting control, Motorized shades");
  assert.equal(detail.jobs[0].title, "Lakewood Ranch");
});

test("the contact and builder forms behave exactly as before", async () => {
  const { sqlite, db } = await freshDb();
  const send = fields => {
    const body = new FormData();
    for (const [name, value] of Object.entries(fields)) body.set(name, value);
    return handleLead(new Request("https://x.test/api/lead", { method: "POST", body }), { CRM_DB: db });
  };
  assert.equal((await send({ form: "trade", company: "ABC Homes", role: "Builder", name: "Pat", phone: "(941) 555-0100", email: "pat@abc.example", project: "123 Main St", roughIn: "May", notes: "Kitchen", systems: "Lighting control" })).status, 200);
  assert.equal((await send({ form: "contact", name: "Ana", phone: "(941) 555-0101", email: "ana@example.com", city: "Sarasota", planning: "Lighting control", timeline: "Now", notes: "Hi" })).status, 200);
  const [trade, contact] = leads(sqlite);
  assert.equal(trade.source, "trade");
  assert.equal(trade.summary, "Kitchen", "trade summary is unchanged");
  assert.equal("systems" in JSON.parse(trade.details), false, "the builder form does not pick up the new fields");
  assert.equal(contact.summary, "Lighting control · Now · Hi");
});
