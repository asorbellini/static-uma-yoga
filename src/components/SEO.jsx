import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import seoConfig from "../../seo.config.js";

const SITE_ORIGIN = seoConfig.canonical.baseUrl.replace(/\/+$/, "");

// Config values may be absolute URLs or site-relative paths.
const toAbsoluteUrl = (url) =>
  /^https?:\/\//i.test(url) ? url : `${SITE_ORIGIN}${url.startsWith("/") ? "" : "/"}${url}`;

// Root keeps its trailing slash; every other path drops it.
const buildCanonicalUrl = (pathname) => {
  const cleanPath = pathname.replace(/\/+$/, "");
  return cleanPath ? `${SITE_ORIGIN}${cleanPath}` : `${SITE_ORIGIN}/`;
};

export default function SEO() {
  const { meta, openGraph, twitter, structuredData, canonical } = seoConfig;
  const { pathname } = useLocation();
  const canonicalUrl = buildCanonicalUrl(pathname);

  return (
    <Helmet>
      {/* Meta básicos */}
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <meta name="keywords" content={meta.keywords} />
      <meta name="author" content={meta.author} />
      <meta name="robots" content={meta.robots} />
      <meta name="viewport" content={meta.viewport} />
      <meta name="googlebot" content={meta.googlebot} />

      {/* Canonical */}
      {canonical.enabled && <link rel="canonical" href={canonicalUrl} />}

      {/* Open Graph */}
      <meta property="og:type" content={openGraph.type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={openGraph.title} />
      <meta property="og:description" content={openGraph.description} />
      <meta property="og:image" content={toAbsoluteUrl(openGraph.image)} />
      <meta property="og:site_name" content={openGraph.siteName} />
      <meta property="og:locale" content={openGraph.locale} />

      {/* Twitter */}
      <meta name="twitter:card" content={twitter.card} />
      <meta name="twitter:site" content={twitter.site} />
      <meta name="twitter:creator" content={twitter.creator} />
      <meta name="twitter:title" content={twitter.title} />
      <meta name="twitter:description" content={twitter.description} />
      <meta name="twitter:image" content={toAbsoluteUrl(twitter.image)} />

      {/* JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          ...structuredData.organization,
        })}
      </script>
    </Helmet>
  );
}
