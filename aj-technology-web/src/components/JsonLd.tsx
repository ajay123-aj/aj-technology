import { getPublicSiteUrl } from "@/lib/publicSiteUrl";
import { PRODUCTS } from "@/lib/products";
import { SITE } from "@/lib/site";

const baseUrl = getPublicSiteUrl();

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${baseUrl}/#organization`,
      name: SITE.name,
      url: baseUrl,
      logo: `${baseUrl}/brand/icon-512.png`,
      description: SITE.description,
      email: SITE.email,
      telephone: "+91-6355471022",
      address: {
        "@type": "PostalAddress",
        addressLocality: SITE.location.city,
        addressRegion: SITE.location.region,
        addressCountry: SITE.location.country,
      },
      sameAs: [SITE.social.linkedin, SITE.social.x],
      contactPoint: {
        "@type": "ContactPoint",
        url: `${baseUrl}/contact`,
        email: SITE.email,
        telephone: "+91-6355471022",
        contactType: "customer service",
        availableLanguage: ["English", "Hindi", "Gujarati"],
      },
      makesOffer: PRODUCTS.map((p) => ({
        "@type": "Offer",
        itemOffered: { "@type": "SoftwareApplication", name: p.name, url: `${baseUrl}/products/${p.slug}` },
      })),
    },
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: baseUrl,
      name: SITE.name,
      description: SITE.description,
      publisher: { "@id": `${baseUrl}/#organization` },
      inLanguage: "en-IN",
    },
  ],
};

export default function JsonLd() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}
