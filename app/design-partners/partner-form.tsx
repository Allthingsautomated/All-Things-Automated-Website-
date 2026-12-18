"use client";

import { useEffect, useRef, useState } from "react";
import {
  partnerAcknowledged, partnerAttribution, partnerConsidering, partnerHomeSizes, partnerInvestment,
  partnerProjectTypes, partnerRoles, partnerStages, partnerSystems,
} from "./partner-options";

// The project-review form for /design-partners. It posts to the same /api/lead endpoint as the other forms,
// but as its own "design-partner" form so these leads stay separate from /for-builders quote requests.

type Status = { state: "idle" | "sending" | "sent" | "error"; message?: string; fields?: string[] };

const errors: Record<string, string> = {
  missing_fields: "Please fill in the highlighted fields.",
  invalid_email: "Please check the email address.",
  invalid_phone: "Please enter a phone number with area code.",
  file_too_large: "The plan file is over 25 MB. Send it by email instead.",
  file_type: "Plans need to be a PDF.",
  verification_failed: "We couldn't verify the submission. Please try again.",
};

function track(name: string) {
  (window as unknown as { plausible?: (event: string) => void }).plausible?.(name);
}

export function PartnerForm({ turnstileSiteKey, email, phone }: {
  turnstileSiteKey: string;
  email: string;
  phone: { display: string; tel: string };
}) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [planNote, setPlanNote] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!turnstileSiteKey || document.querySelector("script[data-turnstile]")) return;
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    script.async = true;
    script.defer = true;
    script.dataset.turnstile = "";
    document.head.appendChild(script);
  }, [turnstileSiteKey]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = new FormData(event.currentTarget);
    if (!body.getAll("systems").length) {
      setStatus({ state: "error", fields: ["systems"], message: errors.missing_fields });
      return;
    }
    // Where the visitor came from (cold email, Instagram ad), read from the page address. Nothing else is collected.
    const query = new URLSearchParams(window.location.search);
    for (const [name, param] of partnerAttribution) body.set(name, query.get(param) ?? "");

    setStatus({ state: "sending" });
    try {
      const response = await fetch("/api/lead", { method: "POST", body });
      const result = (await response.json()) as { ok?: boolean; planStored?: boolean; error?: string; fields?: string[] };
      if (result.ok) {
        track("design_partner_submit");
        setPlanNote(result.planStored === false);
        setStatus({ state: "sent" });
        form.current?.reset();
        return;
      }
      setStatus({
        state: "error",
        fields: result.fields,
        message: errors[result.error ?? ""] ?? `We couldn't send this right now. Please call ${phone.display} or email ${email}.`,
      });
    } catch {
      setStatus({ state: "error", message: `We couldn't send this right now. Please call ${phone.display} or email ${email}.` });
    }
  }

  if (status.state === "sent") {
    return (
      <div className="formDone" role="status">
        <h3>Project received.</h3>
        <p>
          Thank you for sharing your project. Our team will review the information provided and contact you to discuss project fit, available plans and next steps.
          {planNote ? ` File uploads aren't available yet, so please email the plans to ${email}.` : ""}
        </p>
      </div>
    );
  }

  const invalid = (name: string) => (status.fields?.includes(name) ? true : undefined);
  const field = (name: string, label: string, input: React.ReactNode, className = "") => (
    <label className={`field${className ? ` ${className}` : ""}${invalid(name) ? " invalid" : ""}`}>
      <span>{label}</span>
      {input}
    </label>
  );
  const choose = (name: string, label: string, options: string[], required = true) =>
    field(name, required ? `${label} *` : label, (
      <select name={name} required={required} defaultValue="" aria-invalid={invalid(name)}>
        <option value="" disabled={required}>{required ? "Choose one" : "Optional"}</option>
        {options.map(option => <option key={option}>{option}</option>)}
      </select>
    ));

  return (
    <form ref={form} className="leadForm" onSubmit={submit}>
      <input type="hidden" name="form" value="design-partner" />
      {/* Honeypot: hidden from people, filled in by bots. */}
      <div className="hp" aria-hidden="true">
        <label>Website <input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {field("company", "Company *", <input name="company" required maxLength={160} autoComplete="organization" aria-invalid={invalid("company")} />)}
      {choose("role", "Professional role", partnerRoles)}
      {field("name", "Contact name *", <input name="name" required maxLength={120} autoComplete="name" aria-invalid={invalid("name")} />)}
      {field("email", "Business email *", <input name="email" type="email" required maxLength={200} autoComplete="email" aria-invalid={invalid("email")} />)}
      {field("phone", "Phone *", <input name="phone" type="tel" required maxLength={40} autoComplete="tel" aria-invalid={invalid("phone")} />)}
      {field("companySite", "Company website / portfolio", <input name="companySite" maxLength={200} autoComplete="url" inputMode="url" />)}
      {field("project", "Project city or community *", <input name="project" required maxLength={200} aria-invalid={invalid("project")} />)}
      {choose("projectType", "Project type", partnerProjectTypes)}
      {choose("homeSize", "Approximate home size", partnerHomeSizes, false)}
      {choose("stage", "Current project stage", partnerStages)}
      {field("roughIn", "Anticipated rough-in *", <input name="roughIn" required maxLength={40} placeholder="e.g. March 2027" aria-invalid={invalid("roughIn")} />)}
      <fieldset className={`checkGroup wide${invalid("systems") ? " invalid" : ""}`}>
        <legend>Systems under consideration *</legend>
        <div>
          {partnerSystems.map(system => (
            <label key={system}><input type="checkbox" name="systems" value={system} /> {system}</label>
          ))}
        </div>
      </fieldset>
      {choose("investment", "System investment status", partnerInvestment)}
      {choose("considering", "Are you considering ATA for installation?", partnerConsidering)}
      <label className="field wide">
        <span>Project priorities and requirements</span>
        <textarea name="notes" rows={5} maxLength={4000} />
      </label>
      {field("plans", "Project plans (PDF, up to 25 MB, if available)", <input name="plans" type="file" accept="application/pdf,.pdf" aria-invalid={invalid("plans")} />, "wide")}
      <label className={`ackBox wide${invalid("acknowledged") ? " invalid" : ""}`}>
        <input type="checkbox" name="acknowledged" value={partnerAcknowledged} required />
        <span>I understand that complimentary preliminary design is subject to project qualification.</span>
      </label>
      {turnstileSiteKey && <div className="cf-turnstile wide" data-sitekey={turnstileSiteKey} />}
      <div className="formActions wide">
        <button className="button dark" type="submit" disabled={status.state === "sending"}>
          {status.state === "sending" ? "Sending…" : "Submit for project review"} <span aria-hidden="true">↗</span>
        </button>
        <p className="formPrivacy">We use your details only to reply. <a className="inline" href="/privacy">Privacy</a></p>
      </div>
      {status.state === "error" && <p className="formError wide" role="alert">{status.message}</p>}
    </form>
  );
}
