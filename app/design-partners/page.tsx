import { credentialLine } from "../credentials";
import { Picture } from "../images";
import { Arrow, PageHero, PageShell, PhoneLink, pageMeta } from "../site";
import { LeadForm } from "../lead-form";
import { email, lutronPhone, turnstileSiteKey } from "../site-config";

// Campaign landing page for builder, designer and architect outreach. Not linked from the main navigation
// and kept out of search results so it does not compete with /for-builders; outreach emails and ads point here.
export const metadata = {
  ...pageMeta({
    path: "/design-partners",
    title: "Designed Before It's Built: Smart Homes for Builders & Designers | ATA",
    description: "Lighting, shades, audio, cameras and networking planned as one design with your team before the walls close. Lutron, Savant, Sonos and UniFi, chosen for the home.",
  }),
  robots: { index: false, follow: true },
};

const moments = [
  { title: "Arrive", copy: "The entry lights rise to a warm level, the shades settle, and the house is ready before anyone reaches for a switch." },
  { title: "Gather", copy: "One scene sets the kitchen, the great room and the lanai together, so the room matches the evening instead of the other way around." },
  { title: "Wind down", copy: "Lights fade room by room, doors and cameras are checked, and the whole house is quiet without a lap of the downstairs." },
  { title: "Away", copy: "The house stays lived-in and watched, and the person who owns it can see and adjust it from wherever they are." },
];

const systems = [
  { name: "Lutron RadioRA 3", fit: "Lighting and shades that must feel exactly right, in homes where finish, fabric and keypad engraving are part of the design." },
  { name: "Savant", fit: "Whole-home control for larger or more layered properties where lighting, audio, video and climate need to answer to one experience." },
  { name: "Sonos and JBL", fit: "Audio that is planned into the ceilings, walls and lanai, and that guests and family can both use without instructions." },
  { name: "UniFi", fit: "The network and cameras underneath everything else, built so the rest of the house has something solid to stand on." },
];

const stages = [
  { number: "01", title: "At the drawings", copy: "We read the plans with you and mark where the design needs backing, conduit, network drops and keypad locations before they are expensive to change." },
  { number: "02", title: "At rough-in", copy: "Low-voltage wiring is placed and labeled to match the design, coordinated with your electrician and your schedule." },
  { number: "03", title: "At finish", copy: "Devices, finishes and engraving are set to the design intent. Programming and testing happen before the client walks in." },
  { number: "04", title: "After handoff", copy: "The household is shown how the house works, and there is a real person to call when something needs a visit." },
];

export default function DesignPartners() {
  const subject = encodeURIComponent("Plans for a project");
  return (
    <PageShell>
      <PageHero
        slot="builders-hero"
        eyebrow="For builders, designers & architects"
        title="Designed before"
        italic="it's built."
        intro="Lighting, shades, audio, cameras and the network, planned as one design with your team while the walls are still open. Lutron, Savant, Sonos, UniFi. Whatever is right for the home."
        cred={credentialLine("/design-partners")}
      >
        <a className="button" href="#invite">Start a conversation <Arrow /></a>
        <PhoneLink className="lightLink under" phone={lutronPhone} prefix="Call " />
      </PageHero>

      <section className="statement campaignStatement" aria-labelledby="campaign-statement">
        <p className="eyebrow light">A different starting point</p>
        <h2 id="campaign-statement">The technology belongs in the drawings, <em>not on the punch list.</em></h2>
        <p>When the lighting, the network and the audio are designed with the house, they disappear into it. Your client sees the room. The rest is quietly working.</p>
      </section>

      <section className="campaignMoments shell" aria-labelledby="moments-h">
        <div className="campaignHead">
          <p className="eyebrow">What the home does</p>
          <h2 id="moments-h">Four moments in a day, <em>designed on purpose.</em></h2>
        </div>
        <div className="detailGrid campaignGrid">
          {moments.map((item, index) => (
            <article key={item.title}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.copy}</p></article>
          ))}
        </div>
      </section>

      <section className="campaignStrip shell" aria-label="Illustrative interiors">
        <div><Picture slot="brand-lutron" sizes="(max-width: 900px) 100vw, 34vw" /></div>
        <div><Picture slot="home-hero-blue-hour" sizes="(max-width: 900px) 100vw, 34vw" /></div>
        <div><Picture slot="brand-savant" sizes="(max-width: 900px) 100vw, 34vw" /></div>
      </section>

      <section className="ideal shell campaignSystems" aria-labelledby="systems-h">
        <div>
          <p className="eyebrow light">The right system, not our favorite one</p>
          <h2 id="systems-h">We recommend what is best for the house.</h2>
        </div>
        <ul>
          {systems.map(system => (
            <li key={system.name}><strong>{system.name}</strong><span>{system.fit}</span></li>
          ))}
        </ul>
      </section>

      <section className="process shell" aria-labelledby="stages-h">
        <div className="processHead">
          <p className="eyebrow">How we work with your team</p>
          <h2 id="stages-h">Early, coordinated and <em>on your schedule.</em></h2>
        </div>
        <div className="steps">
          {stages.map(stage => (
            <article key={stage.number}><span aria-hidden="true">{stage.number}</span><h3>{stage.title}</h3><p>{stage.copy}</p></article>
          ))}
        </div>
      </section>

      <section className="formSection shell" id="invite">
        <div className="formIntro">
          <p className="eyebrow">See what we would do with your plans</p>
          <h2>Send a set of plans, or just start a conversation.</h2>
          <p>Share a project that is drawn or in progress and tell us what the client cares about. We will come back with a lighting-control design and quote, free for the trade, and a straight answer on which systems suit the house.</p>
        </div>
        <LeadForm kind="trade" turnstileSiteKey={turnstileSiteKey} email={email} phone={lutronPhone} />
      </section>

      <section className="callout shell">
        <p className="eyebrow">Prefer to talk first?</p>
        <div>
          <h2>Call, or send the plans by email.</h2>
          <div>
            <p>Large plan sets and several files are easier by email.</p>
            <a className="under" href={`mailto:${email}?subject=${subject}`}>{email} <Arrow /></a>
            <PhoneLink className="under" phone={lutronPhone} />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
