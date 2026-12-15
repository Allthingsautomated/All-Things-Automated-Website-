import { locationOrder, locations } from "../locations";
import { Arrow, AssessmentBand, JsonLd, PageHero, PageShell, PhoneLink, breadcrumbData, pageMeta } from "../site";
import { bookPath, mainPhone, serviceArea, siteUrl } from "../site-config";

export const metadata = pageMeta({
  path: "/service-area",
  title: "Service Area: Sarasota to Tampa | All Things Automated",
  description: "Serving Sarasota, Lakewood Ranch, Bradenton, Venice and Tampa, plus Longboat, Siesta and Casey Key, with lighting control, cameras, networking and smart homes.",
});

export default function ServiceArea() {
  return (
    <PageShell>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Smart home design and installation",
        url: `${siteUrl}/service-area`,
        provider: { "@id": `${siteUrl}/#business` },
        areaServed: serviceArea.map(name => ({ "@type": "City", name })),
      }} />
      <JsonLd data={breadcrumbData([["Service area", "/service-area"]])} />
      <PageHero slot="service-area-hero" eyebrow="Service area" title="Sarasota and" italic="the Gulf Coast." intro="Based in Sarasota since 2019, we work across Sarasota and Manatee counties and up to Tampa.">
        <a className="button" href={bookPath}>Discuss your project <Arrow /></a>
        <PhoneLink className="lightLink under" phone={mainPhone} prefix="Call " />
      </PageHero>
      <section className="moreServices shell">
        <p className="eyebrow">Jump to a city</p>
        <ul>
          {locationOrder.map(slug => <li key={slug}><a href={`#${slug}`}>{locations[slug].city} <Arrow /></a></li>)}
        </ul>
      </section>
      <section className="areaCities shell">
        {locationOrder.map(slug => {
          const location = locations[slug];
          return (
            <article key={slug} id={slug}>
              <div>
                <p className="eyebrow">{location.county}</p>
                <h2>{location.city}</h2>
              </div>
              <div>
                <p>{location.summary}</p>
                <ul>{location.links.map(link => <li key={link.href}><a href={link.href}>{link.label} <Arrow /></a></li>)}</ul>
              </div>
            </article>
          );
        })}
        <article id="islands">
          <div>
            <p className="eyebrow">Barrier islands</p>
            <h2>Longboat, Siesta &amp; Casey Key</h2>
          </div>
          <div>
            <p>Island homes get the same planning as anywhere else, with extra attention to salt air, storm protection, and remote access for owners who are away part of the year.</p>
          </div>
        </article>
      </section>
      <section className="areaMap shell">
        <iframe
          src="https://www.google.com/maps?q=Sarasota%2C+FL&z=9&output=embed"
          title="Map of the All Things Automated service area, from Tampa to Venice"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <p>
          <span>Tampa to Venice, centered on Sarasota</span>
          <a className="under" href="https://www.google.com/maps/search/?api=1&query=Sarasota%2C+FL" target="_blank" rel="noopener">Google Maps</a>
          <a className="under" href="https://maps.apple.com/?q=Sarasota%2C+FL&z=9" target="_blank" rel="noopener">Apple Maps</a>
        </p>
      </section>
      <section className="callout shell">
        <p className="eyebrow">Not sure if you&apos;re in range?</p>
        <div>
          <h2>Call and we will tell you.</h2>
          <div>
            <p>If your home is between Venice and Tampa, we can almost certainly help. If it is a little farther, we will say so plainly.</p>
            <PhoneLink className="under" phone={mainPhone} />
          </div>
        </div>
      </section>
      <AssessmentBand />
    </PageShell>
  );
}
