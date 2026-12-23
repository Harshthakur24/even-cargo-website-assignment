import Image from "next/image";
import riderAmberJacket from "@/assets/photos/rider-amber-jacket.jpg";
import { metricsByTheme } from "@/content/metrics";
import styles from "./agency.module.css";

export function Agency() {
  return (
    <section className={styles.agency} aria-labelledby="agency-title">
      <div className={`wrap ${styles.grid}`}>
        <Image
          className={styles.photo}
          src={riderAmberJacket}
          alt="A woman in a yellow and black jacket and a helmet sits on her scooter, looking ahead"
          sizes="(max-width: 54rem) 100vw, 386px"
          placeholder="blur"
        />
        <div>
          <p className="section-label">
            Beyond income: greater agency and independence
          </p>
          <h2 id="agency-title">
            Employment changes more than a woman&rsquo;s income. It changes her choices.
          </h2>
          <h3 className={styles.learnings}>Our ten-year learning highlights</h3>
          <ul className={styles.list}>
            {metricsByTheme("agency").map(({ id, display, label }) => (
              <li key={id}>
                <strong>{display}</strong> {label}
              </li>
            ))}
          </ul>
          <p className={styles.conclusion}>
            The impact of employment extends beyond income to confidence, agency and
            participation in household decisions.
          </p>
        </div>
      </div>
    </section>
  );
}
