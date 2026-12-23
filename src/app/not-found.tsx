import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { links } from "@/lib/links";
import styles from "./not-found.module.css";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className={`wrap ${styles.lost}`}>
      <h1>This road doesn&rsquo;t go anywhere.</h1>
      <p>The page may have moved, or the address may have a typo.</p>
      <div className={styles.actions}>
        <ButtonLink href="/" look="blue">
          Go to the homepage
        </ButtonLink>
        <ButtonLink href={links.impact} look="outline">
          See our impact
        </ButtonLink>
      </div>
    </div>
  );
}
