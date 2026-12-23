import { organisation } from "@/content/organisation";
import { siteUrl } from "@/lib/site-url";

const { address, email, founded, name, phone, social } = organisation;

const data = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name,
  url: siteUrl,
  foundingDate: String(founded),
  email,
  telephone: phone.href.replace("tel:", ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: address.street,
    addressLocality: address.city,
    postalCode: address.postcode,
    addressCountry: "IN",
  },
  sameAs: social.map(({ href }) => href),
};

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
