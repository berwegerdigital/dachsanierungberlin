import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
}

export default function SEO({
  title = "Dachsanierung Berlin | Professionelle Dachdecker Vermittlung",
  description = "Professionelle Dachsanierung in Berlin. Wir verbinden private Eigentümer mit erfahrenen Dachdecker-Fachbetrieben in Ihrer Region. Kostenlos und unverbindlich.",
  canonical
}: SEOProps) {
  const currentUrl = typeof window !== 'undefined'
    ? `${window.location.origin}${window.location.pathname}`
    : canonical || "https://dachsanierungberlin.de";
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={currentUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="de_DE" />
      <meta name="robots" content="index, follow" />

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "Dachsanierung Berlin",
          "image": "https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&q=80&w=2000",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Berlin",
            "addressRegion": "Berlin",
            "addressCountry": "DE"
          },
          "priceRange": "€€€",
          "telephone": "+4930123456789",
          "url": currentUrl
        })}
      </script>
    </Helmet>
  );
}
