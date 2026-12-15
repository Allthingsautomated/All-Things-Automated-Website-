import { Picture, type SlotName } from "../images";
import { Arrow, AssessmentBand, PageHero, PageShell, PhoneLink, pageMeta } from "../site";
import { bookPath, mainPhone } from "../site-config";

export const metadata = pageMeta({
  path: "/process",
  title: "How We Work: Assess, Design, Install, Support | ATA",
  description: "Our five-step process, from the on-site assessment through design, installation, teaching the household and long-term support.",
});

const steps: { number: string; title: string; copy: string; points: string[]; image: SlotName }[] = [
  {
    number: "01",
    title: "Assess",
    copy: "We walk the property, listen carefully, document the existing conditions, and identify the opportunities and constraints.",
    points: ["A walk-through of the whole property", "Your goals, routines and frustrations", "Existing wiring, network and equipment noted"],
    image: "process-01-assess",
  },
  {
    number: "02",
    title: "Design",
    copy: "We coordinate systems, infrastructure, product choices and locations into one clear plan before any work starts.",
    points: ["Device locations and system layout", "Product choices explained in plain language", "One plan and scope to review"],
    image: "process-02-design",
  },
  {
    number: "03",
    title: "Install",
    copy: "Our team handles installation, finish details, programming, testing, and commissioning.",
    points: ["Clean wiring and tidy finish details", "Programming matched to the design", "Testing before we call it done"],
    image: "process-03-install",
  },
  {
    number: "04",
    title: "Teach",
    copy: "We make sure the household understands the system and that everyday functions feel natural.",
    points: ["A walkthrough with everyone who lives there", "Everyday controls kept simple", "Answers to the questions that come up"],
    image: "process-04-teach",
  },
  {
    number: "05",
    title: "Support",
    copy: "We remain available as the property, technology, and your needs evolve.",
    points: ["Phone support after handoff", "Service calls when a visit is needed", "Room to add rooms and systems later"],
    image: "process-05-support",
  },
];

export default function Process() {
  return (
    <PageShell>
      <PageHero slot="process-hero" eyebrow="The ATA process" title="Thoughtful before" italic="technical." intro="The best systems begin with listening. We design around the property, the people using it, and the experience they want every day.">
        <a className="button" href={bookPath}>Book an assessment <Arrow /></a>
        <PhoneLink className="lightLink under" phone={mainPhone} prefix="Call " />
      </PageHero>
      <section className="processSteps shell">
        {steps.map(step => (
          <article key={step.number}>
            <Picture slot={step.image} sizes="(max-width: 900px) 100vw, 50vw" />
            <div>
              <span aria-hidden="true">{step.number}</span>
              <h2>{step.title}</h2>
              <p>{step.copy}</p>
              <ul>{step.points.map(point => <li key={point}>{point}</li>)}</ul>
            </div>
          </article>
        ))}
      </section>
      <AssessmentBand />
    </PageShell>
  );
}
