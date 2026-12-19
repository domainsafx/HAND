export default function WebsiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",

    "@id": "https://www.handngo.org/#website",

    url: "https://www.handngo.org",

    name: "HAND — Human Action for Need and Development",

    description:
      "HAND describes work in livelihood skills, education, rural development, and climate-related initiatives.",

    publisher: {
      "@id": "https://www.handngo.org/#organization",
    },

    inLanguage: "en-IN",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
}
