import { DESCRIPTION, DOCS_URL, REPOSITORY, SITE_URL, VERSION } from "@/lib/site";

/** Tells search engines what the site is, and what the library is. https://schema.org has the words. */
const data = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "discord.rt",
      url: `${SITE_URL}/`,
      description: DESCRIPTION,
      inLanguage: "en",
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": `${SITE_URL}/#library`,
      name: "discord.rt",
      description: DESCRIPTION,
      url: `${SITE_URL}/`,
      codeRepository: REPOSITORY,
      programmingLanguage: "Rattle",
      version: VERSION,
      license: "https://www.apache.org/licenses/LICENSE-2.0",
      sameAs: [REPOSITORY, DOCS_URL],
    },
  ],
};

export function StructuredData() {
  // Without the replacement, a "</script>" in a text would end the script.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
