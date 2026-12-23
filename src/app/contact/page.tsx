import { randomUUID } from "node:crypto";
import type { Metadata } from "next";
import { organisation } from "@/content/organisation";
import { EnquiryForm } from "./enquiry-form";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Get in touch",
  description:
    "Partner with Even Cargo, or ask us about our work creating employment for women in logistics and the gig economy.",
  alternates: { canonical: "/contact" },
};

type Props = { searchParams: Promise<{ about?: string | string[] }> };

export default async function ContactPage({ searchParams }: Props) {
  const partnering = (await searchParams).about === "partner";
  const { address, email, phone } = organisation;

  return (
    <div className={`wrap ${styles.contact}`}>
      <div className={styles.intro}>
        <h1>{partnering ? "Partner with us" : "Get in touch"}</h1>
        <p className={styles.lead}>
          Join us in creating a more inclusive and accessible employment ecosystem.
        </p>
        <address>
          <a href={`mailto:${email}`}>{email}</a>
          <a href={phone.href}>{phone.display}</a>
          <span>
            {address.street}
            <br />
            {address.city} {address.postcode}
          </span>
        </address>
      </div>
      <EnquiryForm
        key={partnering ? "partner" : "general"}
        intent={partnering ? "partner" : "general"}
        submission={randomUUID()}
      />
    </div>
  );
}
