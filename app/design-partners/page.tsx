import { credentialLine } from "../credentials";
import { Picture } from "../images";
import { Arrow, PageHero, PageShell, PhoneLink, pageMeta } from "../site";
import { bookPath, email, mainPhone, turnstileSiteKey } from "../site-config";
import { PartnerForm } from "./partner-form";

// Campaign landing page for builder, designer and architect outreach. Not linked from the main navigation
// and kept out of search results so it does not compete with /for-builders; outreach emails and ads point here.
// /for-builders stays the Lutron RadioRA 3 offer (and the only place the Lutron line appears); this page is the broader
// design-partner program, so it uses the main business line.
export const metadata = {
  ...pageMeta({
    path: "/design-partners",
    title: "Designed Before It's Built: Technology Integration for Builders | ATA",
    description: "A technology integration partner for custom homes and major renovations. Lighting control, shades, audio, networking and security coordinated with your team from the drawings through homeowner handoff.",
  }),
  robots: { index: false, follow: true },
};

const included = [
  "Initial review of available project plans",
  "Preliminary lighting-control recommendations",
  "Identification of integration and prewire requirements",
  "A proposed installation scope based on the available information",
];

const benefits = [
  { title: "Fewer surprises during construction", copy: "Identify technology requirements before rough-in and drywall." },
  { title: "Preserve the design intent", copy: "Coordinate keypad finishes, shade fabrics, speaker locations and visible technology." },
  { title: "Coordinate with your trades", copy: "Plan infrastructure, installation milestones and commissioning around the construction schedule." },
  { title: "Deliver a better finished home", copy: "Provide integrated systems, homeowner training and ongoing support after handoff." },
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

const fits = [
  { title: "Custom home construction", copy: "Including integrated lighting, network infrastructure and whole-home automation." },
  { title: "Major residential renovations", copy: "Where several rooms or systems are being upgraded together." },
  { title: "Ongoing trade partnerships", copy: "Builders and design firms seeking a dependable integration partner across multiple projects." },
];

export default function DesignPartners() {
  const subject = encodeURIComponent("Plans for a project");
  return (
    <PageShell>
      <PageHero
        slot="builders-hero"
        eyebrow="For custom builders, designers & architects"
        title="Designed before"
        italic="it's built."
        intro="A technology integration partner for custom homes and major renovations. We coordinate lighting control, motorized shades, audio, networking and security with your team from the drawings through homeowner handoff."
        cred={credentialLine("/design-partners")}
      >
        <a className="button" href="#invite">Submit your project <Arrow /></a>
        <span className="heroNote">Serving Florida&apos;s Gulf Coast</span>
      </PageHero>

      <section className="ideal shell campaignOffer" id="program" aria-labelledby="offer-h">
        <div>
          <p className="eyebrow light">Our design partner program</p>
          <h2 id="offer-h">Let&apos;s look at the plans before construction begins.</h2>
          <p>We offer qualified trade partners a complimentary preliminary lighting-control design and proposal for active construction and renovation projects.</p>
          <p>Share your plans, project scope and anticipated construction schedule. We&apos;ll identify the right systems for the home and determine how ATA can support the project through installation and commissioning.</p>
        </div>
        <div>
          <h3>What&apos;s included</h3>
          <ul>
            {included.map(item => <li key={item}>{item}</li>)}
          </ul>
          <p className="offerNote">Detailed construction drawings, revisions, on-site assessments and engineering coordination are arranged separately as the project progresses.</p>
        </div>
      </section>

      <section className="campaignMoments campaignBenefits shell" aria-labelledby="benefits-h">
        <div className="campaignHead">
          <p className="eyebrow">Why bring us in early</p>
          <h2 id="benefits-h">The technology belongs in the drawings, <em>not on the punch list.</em></h2>
        </div>
        <div className="detailGrid campaignGrid">
          {benefits.map((item, index) => (
            <article key={item.title}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.copy}</p></article>
          ))}
        </div>
      </section>

      <section className="campaignStrip shell" aria-label="Illustrative interiors">
        <div><Picture slot="brand-lutron" sizes="(max-width: 900px) 100vw, 34vw" /></div>
        <div><Picture slot="home-hero-blue-hour" sizes="(max-width: 900px) 100vw, 34vw" /></div>
        <div><Picture slot="brand-savant" sizes="(max-width: 900px) 100vw, 34vw" /></div>
        <p className="campaignCaption">Illustrative interiors, not ATA project photos</p>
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

      <section className="campaignFit shell" aria-labelledby="fit-h">
        <div className="campaignHead">
          <p className="eyebrow">Project fit</p>
          <h2 id="fit-h">Built for projects that require <em>more than a single system.</em></h2>
        </div>
        <ul className="fitList">
          {fits.map(item => (
            <li key={item.title}><strong>{item.title}</strong><span>{item.copy}</span></li>
          ))}
        </ul>
        <div className="fitNote">
          <p>Our complimentary design opportunity is intended for trade-led projects considering ATA as their installation partner.</p>
          <p>Homeowners planning an independent project can <a className="inline" href={bookPath}>book a professional on-site assessment</a>.</p>
        </div>
      </section>

      <section className="formSection shell" id="invite">
        <div className="formIntro">
          <p className="eyebrow">Design partner program</p>
          <h2>Submit a project for review.</h2>
          <p>Share a few details about your project so we can determine the best next step. Plans are welcome with your first submission. Before we begin a preliminary design, we will need enough of the drawings to work from.</p>
        </div>
        <PartnerForm turnstileSiteKey={turnstileSiteKey} email={email} phone={mainPhone} />
      </section>

      <section className="callout shell">
        <p className="eyebrow">Prefer to talk first?</p>
        <div>
          <h2>Call, or send the plans by email.</h2>
          <div>
            <p>Large plan sets and several files are easier by email.</p>
            <a className="under" href={`mailto:${email}?subject=${subject}`}>{email} <Arrow /></a>
            <PhoneLink className="under" phone={mainPhone} />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
