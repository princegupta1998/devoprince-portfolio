import { site, projects, faqs, services, stack, education } from "./site";

/** JSON-LD graph: Person + WebSite + ProfilePage + ProfessionalService + FAQPage + projects */
export function buildSchema() {
  const personId = `${site.url}/#person`;
  const websiteId = `${site.url}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        alternateName: site.brand,
        url: site.url,
        image: `${site.url}/opengraph-image`,
        email: `mailto:${site.email}`,
        jobTitle: site.role,
        description: site.description,
        address: {
          "@type": "PostalAddress",
          addressLocality: site.location.city,
          addressRegion: site.location.region,
          addressCountry: site.location.countryCode,
        },
        alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
        knowsAbout: Object.values(stack).flat(),
        sameAs: site.socials.filter((s) => !s.href.includes("wa.link")).map((s) => s.href),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: site.url,
        name: `${site.name} — ${site.brand}`,
        description: site.description,
        inLanguage: "en-IN",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${site.url}/#profile`,
        url: site.url,
        name: site.title,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        dateModified: new Date().toISOString(),
      },
      {
        "@type": "ProfessionalService",
        "@id": `${site.url}/#service`,
        name: `${site.brand} — Web Development`,
        url: site.url,
        email: site.email,
        founder: { "@id": personId },
        areaServed: "Worldwide",
        address: {
          "@type": "PostalAddress",
          addressLocality: site.location.city,
          addressRegion: site.location.region,
          addressCountry: site.location.countryCode,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Web development services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: s.body },
          })),
        },
      },
      {
        "@type": "ItemList",
        "@id": `${site.url}/#work`,
        name: "Selected work",
        itemListElement: projects.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "SoftwareApplication",
            name: p.title,
            description: p.summary,
            applicationCategory: "WebApplication",
            operatingSystem: "Web",
            ...(p.live ? { url: p.live } : {}),
            creator: { "@id": personId },
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
