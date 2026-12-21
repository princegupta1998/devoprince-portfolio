import { site, services, homeFaqs, education, stack, type Service, type CaseStudy } from "./site";

export const personId = `${site.url}/#person`;
export const businessId = `${site.url}/#business`;
export const websiteId = `${site.url}/#website`;

const address = {
  "@type": "PostalAddress",
  addressLocality: site.location.city,
  addressRegion: site.location.region,
  addressCountry: site.location.countryCode,
};

export function personNode() {
  return {
    "@type": "Person",
    "@id": personId,
    name: site.name,
    alternateName: site.brand,
    url: site.url,
    image: `${site.url}/opengraph-image`,
    email: `mailto:${site.email}`,
    jobTitle: site.role,
    description: site.description,
    address,
    alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
    knowsAbout: Object.values(stack).flat(),
    sameAs: site.socials.map((s) => s.href),
  };
}

export function businessNode() {
  return {
    "@type": "ProfessionalService",
    "@id": businessId,
    name: `${site.name}, Freelance Web Developer`,
    alternateName: site.brand,
    url: site.url,
    email: site.email,
    image: `${site.url}/opengraph-image`,
    logo: `${site.url}/logo-512.png`,
    founder: { "@id": personId },
    address,
    areaServed: "Worldwide",
    knowsLanguage: ["en", "hi"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Web development services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, url: `${site.url}/services/${s.slug}` },
      })),
    },
  };
}

export function homeSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode(),
      businessNode(),
      { "@type": "WebSite", "@id": websiteId, url: site.url, name: `${site.name} | ${site.brand}`, inLanguage: "en-IN", publisher: { "@id": personId } },
      faqNode(homeFaqs, "/"),
    ],
  };
}

export function breadcrumbNode(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${site.url}${it.path}` })),
  };
}

export function faqNode(faqs: { q: string; a: string }[], path: string) {
  return {
    "@type": "FAQPage",
    "@id": `${site.url}${path === "/" ? "" : path}#faq`,
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function serviceSchema(s: Service) {
  const path = `/services/${s.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${site.url}${path}#service`,
        name: s.title,
        serviceType: s.title,
        description: s.metaDescription,
        url: `${site.url}${path}`,
        provider: { "@id": businessId },
        areaServed: "Worldwide",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${s.title}: what's included`,
          itemListElement: s.deliverables.map((d) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: d } })),
        },
      },
      businessNode(),
      breadcrumbNode([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: s.title, path }]),
      faqNode(s.faqs, path),
    ],
  };
}

export function caseStudySchema(c: CaseStudy) {
  const path = `/work/${c.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${site.url}${path}#work`,
        name: c.title,
        headline: `${c.title}: ${c.kind}`,
        description: c.summary,
        url: `${site.url}${path}`,
        creator: { "@id": personId },
        dateCreated: c.year,
        keywords: c.stack.join(", "),
        ...(c.live ? { sameAs: c.live } : {}),
      },
      personNode(),
      breadcrumbNode([{ name: "Home", path: "/" }, { name: "Work", path: "/work" }, { name: c.title, path }]),
    ],
  };
}

export function simplePageSchema(type: "AboutPage" | "ContactPage" | "CollectionPage", name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": type, "@id": `${site.url}${path}#page`, url: `${site.url}${path}`, name, isPartOf: { "@id": websiteId }, about: { "@id": personId } },
      personNode(),
      ...(type === "ContactPage" ? [businessNode()] : []),
      breadcrumbNode([{ name: "Home", path: "/" }, { name, path }]),
    ],
  };
}


export function locationSchema(l: import("./locations").LocationPage) {
  const path = `/${l.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${site.url}${path}#page`,
        url: `${site.url}${path}`,
        name: l.seoTitle,
        description: l.metaDescription,
        isPartOf: { "@id": websiteId },
        about: { "@id": businessId },
        inLanguage: "en-IN",
      },
      {
        "@type": "Service",
        "@id": `${site.url}${path}#service`,
        name: l.h1,
        serviceType: "Web development",
        description: l.metaDescription,
        url: `${site.url}${path}`,
        provider: { "@id": businessId },
        areaServed: l.areaServed.map((a) => ({ "@type": a.type, name: a.name })),
      },
      businessNode(),
      breadcrumbNode([{ name: "Home", path: "/" }, { name: l.h1, path }]),
      faqNode(l.faqs, path),
    ],
  };
}

export function blogIndexSchema(list: import("./blog").Post[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${site.url}/blog#blog`,
        url: `${site.url}/blog`,
        name: "devoprince blog: websites, Shopify, WordPress and SEO",
        publisher: { "@id": personId },
        blogPost: list.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${site.url}/blog/${p.slug}`, datePublished: p.published })),
      },
      personNode(),
      breadcrumbNode([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }]),
    ],
  };
}

export function postSchema(p: import("./blog").Post) {
  const path = `/blog/${p.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${site.url}${path}#post`,
        headline: p.title,
        description: p.description,
        url: `${site.url}${path}`,
        mainEntityOfPage: `${site.url}${path}`,
        image: `${site.url}${path}/opengraph-image`,
        datePublished: p.published,
        dateModified: p.updated,
        inLanguage: "en-IN",
        keywords: p.keywords.join(", "),
        articleSection: p.category,
        author: { "@id": personId },
        publisher: { "@id": personId },
        isPartOf: { "@id": `${site.url}/blog#blog` },
      },
      personNode(),
      breadcrumbNode([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: p.title, path }]),
    ],
  };
}
