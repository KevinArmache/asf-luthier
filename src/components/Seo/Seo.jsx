import Head from "next/head";
import { site, developer, absoluteUrl, globalJsonLd } from "@/config/site";

const Seo = ({
  title,
  description = site.defaultDescription,
  path = "/",
  image = site.defaultImage,
  noindex = false,
  jsonLd,
}) => {
  // No title (home page) → "Adrien Savary-Freestone – Luthier in Vincennes, Paris"
  const fullTitle = title
    ? `${title} | ${site.luthier}`
    : `${site.luthier} – ${site.tagline}`;
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  const schemas = [globalJsonLd, ...(jsonLd ? [jsonLd] : [])];

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta
        name="robots"
        content={noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}
      />
      {!noindex && <link rel="canonical" href={url} />}
      <meta name="author" content={site.luthier} />
      <meta name="creator" content={developer.name} />
      <link rel="author" href="/humans.txt" />
      <meta name="theme-color" content="#4D4D4D" />

      <link rel="icon" href="/favicon.ico" sizes="48x48" />
      <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      <link rel="manifest" href="/site.webmanifest" />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={`${site.luthier} – ${site.name}`} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {schemas.map((schema, i) => (
        <script
          key={`jsonld-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </Head>
  );
};

export default Seo;
