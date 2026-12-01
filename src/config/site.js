// Single source of truth for SEO metadata and structured data.
export const SITE_URL = "https://asf-luthier.com";

export const site = {
  name: "ASF Luthier",
  luthier: "Adrien Savary-Freestone",
  tagline: "Luthier in Vincennes, Paris",
  defaultDescription:
    "Adrien Savary-Freestone, luthier in Vincennes near Paris, builds handmade classical and romantic guitars in the Spanish and French traditions, inspired by Torres, García, Bouchet, Arias and Lacote.",
  defaultImage: "/og-image.jpg",
  email: "savary.adrien@gmail.com",
  telephone: "+33785392044",
  instagram: "https://www.instagram.com/asf_luthier/",
  facebook: "https://www.facebook.com/asf.luthier/",
};

export const developer = {
  name: "Kevin Armache",
  jobTitle: "Web Developer",
  url: "https://github.com/KevinArmache",
};

export const absoluteUrl = (path = "/") =>
  /^https?:\/\//.test(path) ? path : `${SITE_URL}${encodeURI(path)}`;

const IDS = {
  business: `${SITE_URL}/#business`,
  luthier: `${SITE_URL}/#luthier`,
  website: `${SITE_URL}/#website`,
  developer: `${SITE_URL}/#developer`,
};

// Structured data present on every page.
export const globalJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": IDS.business,
      name: `${site.luthier} – ${site.name}`,
      alternateName: site.name,
      description: site.defaultDescription,
      url: `${SITE_URL}/`,
      logo: absoluteUrl("/icon-512.png"),
      image: absoluteUrl(site.defaultImage),
      email: site.email,
      telephone: site.telephone,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Vincennes",
        addressRegion: "Île-de-France",
        addressCountry: "FR",
      },
      areaServed: "Worldwide",
      knowsLanguage: ["en", "fr"],
      founder: { "@id": IDS.luthier },
      sameAs: [site.instagram, site.facebook],
    },
    {
      "@type": "Person",
      "@id": IDS.luthier,
      name: site.luthier,
      jobTitle: "Luthier",
      description:
        "Guitar maker specialised in classical and romantic guitars, trained in Paris, Newark (UK) and Puurs (Belgium).",
      award:
        "Third Prize, Antonio Marin Montero International Guitar Making Competition, Granada (2022)",
      worksFor: { "@id": IDS.business },
      url: `${SITE_URL}/about`,
      sameAs: [site.instagram, site.facebook],
    },
    {
      "@type": "WebSite",
      "@id": IDS.website,
      name: `${site.luthier} – ${site.name}`,
      url: `${SITE_URL}/`,
      inLanguage: "en",
      publisher: { "@id": IDS.business },
      creator: { "@id": IDS.developer },
    },
    {
      "@type": "Person",
      "@id": IDS.developer,
      name: developer.name,
      jobTitle: developer.jobTitle,
      url: developer.url,
      sameAs: [developer.url],
    },
  ],
};
