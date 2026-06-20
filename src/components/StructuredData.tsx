export default function StructuredData() {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "LOTGLO SOFTWARE (OPC) PRIVATE LIMITED",
    url: "https://lotgloglobaltech.in",
    logo: "https://lotgloglobaltech.in/logo.svg",
    description:
      "LOTGLO SOFTWARE (OPC) PRIVATE LIMITED specializes in world-class staffing solutions including Permanent Staffing, Contract Staffing, Hire-Train-Deploy, and Offshore Staffing across Banking, Healthcare, Hospitality and EdTech.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-83411-16676",
      contactType: "customer service",
      availableLanguage: ["English", "Hindi"],
    },
    sameAs: [
      "https://www.linkedin.com/company/lotgloglobaltech",
      "https://twitter.com/lotgloglobaltech",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Staffing Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Permanent Staffing" },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Contract Staffing" },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Hire-Train-Deploy" },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Offshore Staffing" },
        },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "RPO" } },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Payroll Outsourcing" },
        },
      ],
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "LOTGLO SOFTWARE (OPC) PRIVATE LIMITED",
    url: "https://lotgloglobaltech.in",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate:
          "https://lotgloglobaltech.in/search?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
