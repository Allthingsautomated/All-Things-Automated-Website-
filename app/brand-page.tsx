import { credentialLabel } from "./credentials";
import { Picture, hasImage, imageUrl } from "./images";
import { type BrandPage, brandOrder, brandPages } from "./partners";
import { Arrow, AssessmentBand, JsonLd, PageHero, PageShell, PhoneLink, breadcrumbData, pageMeta } from "./site";
import { bookPath, mainPhone, siteUrl } from "./site-config";

export function brandMeta(brand: BrandPage) {
  return pageMeta({ path: `/partners/${brand.id}`, title: brand.metaTitle, description: brand.metaDescription });
}

// A page for one brand or system. Same layout as the systems pages (/services/*): hero, statement, four columns,
// second image, "strong fit" band, optional callout. The projects section appears once the brand has real projects.
export function BrandPageView({ brand }: { brand: BrandPage }) {
  const others = brandOrder.filter(id => id !== brand.id).map(id => brandPages[id]);
  const credential = credentialLabel(brand.credentialId ?? brand.id);
  return (
    <PageShell>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: `${brand.name} — All Things Automated`,
        description: brand.metaDescription,
        url: `${siteUrl}/partners/${brand.id}`,
        about: { "@type": "Thing", name: brand.name },
        provider: { "@id": `${siteUrl}/#business` },
        ...(imageUrl(brand.image) && { primaryImageOfPage: { "@type": "ImageObject", url: `${siteUrl}${imageUrl(brand.image)}` } }),
      }} />
      <JsonLd data={breadcrumbData([["Systems", "/services"], [brand.name, `/partners/${brand.id}`]])} />
      <PageHero slot={brand.image} eyebrow={brand.eyebrow} title={brand.title} italic={brand.italic} intro={brand.intro} cred={credential || undefined}>
        <a className="button" href={bookPath}>Discuss your project <Arrow /></a>
        <PhoneLink className="lightLink under" phone={mainPhone} prefix="Call " />
      </PageHero>
      <section className="serviceIntro shell">
        <p className="eyebrow">Designed as a complete system</p>
        <h2>{brand.statement}</h2>
      </section>
      <section className="detailGrid shell">
        {brand.offer.map((item, index) => (
          <article key={item.title}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
          </article>
        ))}
      </section>
      {hasImage(brand.secondImage) && (
        <section className="inlineImage shell">
          <Picture slot={brand.secondImage} sizes="(max-width: 900px) 100vw, 1200px" />
        </section>
      )}
      <section className="ideal shell">
        <div>
          <p className="eyebrow light">A strong fit for</p>
          <h2>{brand.idealHeading ?? "Built around the property, not a box of devices."}</h2>
        </div>
        <ul>{brand.ideal.map(item => <li key={item}>{item}</li>)}</ul>
      </section>
      {brand.projects.length > 0 && (
        <section className="brandProjects shell">
          <p className="eyebrow">{brand.name} projects</p>
          <div>
            {brand.projects.map(project => (
              <article key={project.title}>
                {project.image && <img src={project.image} alt={project.title} loading="lazy" decoding="async" />}
                <span>{project.city}</span>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
              </article>
            ))}
          </div>
        </section>
      )}
      {brand.callout && (
        <section className="callout shell">
          <p className="eyebrow">{brand.callout.eyebrow}</p>
          <div>
            <h2>{brand.callout.heading}</h2>
            <div>
              <p>{brand.callout.copy}</p>
              <a className="under" href={brand.callout.href}>{brand.callout.link} <Arrow /></a>
            </div>
          </div>
        </section>
      )}
      <section className="moreServices shell">
        <p className="eyebrow">Related services</p>
        <ul>{brand.related.map(link => <li key={link.href}><a href={link.href}>{link.label} <Arrow /></a></li>)}</ul>
      </section>
      <section className="moreServices shell">
        <p className="eyebrow">More systems we install</p>
        <ul>{others.map(other => <li key={other.id}><a href={`/partners/${other.id}`}>{other.name} <Arrow /></a></li>)}</ul>
      </section>
      <AssessmentBand />
    </PageShell>
  );
}
