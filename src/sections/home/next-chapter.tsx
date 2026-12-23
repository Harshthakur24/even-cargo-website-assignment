import Image from "next/image";
import fasteningHelmet from "@/assets/photos/fastening-helmet.jpg";
import { ButtonLink } from "@/components/button-link";
import { links } from "@/lib/links";
import styles from "./next-chapter.module.css";

export function NextChapter() {
  return (
    <section className={styles.chapter} aria-labelledby="chapter-title">
      <div className={`wrap ${styles.grid}`}>
        <Image
          className={styles.photo}
          src={fasteningHelmet}
          alt="A delivery associate in a blue shirt fastens the strap of her helmet before setting off"
          sizes="(max-width: 54rem) 100vw, 620px"
          placeholder="blur"
        />
        <div className={styles.copy}>
          <p className="section-label">Our next chapter</p>
          <h2 id="chapter-title">Making the Gig Economy Work for Women.</h2>
          <p className={styles.lead}>
            The world of work is changing. We want women to be part of that change.
          </p>
          <p>
            Our experience in logistics has given us an understanding of the barriers
            women face in accessing employment. We are taking this experience forward to
            build a more inclusive gig economy.
          </p>
          <div>
            <ButtonLink href={links.impact} look="amber">
              Explore Our Work
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
