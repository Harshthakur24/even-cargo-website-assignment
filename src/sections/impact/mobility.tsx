import Image from "next/image";
import ridingLesson from "@/assets/photos/riding-lesson.jpg";
import { metricsByTheme } from "@/content/metrics";
import styles from "./mobility.module.css";

export function Mobility() {
  return (
    <section className={styles.mobility} aria-labelledby="mobility-title">
      <div className="wrap">
        <div className={styles.intro}>
          <div>
            <p className="section-label">Mobility: the first step towards employment</p>
            <h2 id="mobility-title">
              Before women can earn, they must be able to move.
            </h2>
            <p className={styles.lead}>
              Our experience has shown that mobility is one of the most important
              barriers to women&rsquo;s participation in employment.
            </p>
          </div>
          <Image
            src={ridingLesson}
            alt="Trainees in helmets and numbered bibs gather around an instructor seated on a white scooter"
            sizes="(max-width: 54rem) 100vw, 386px"
            placeholder="blur"
          />
        </div>

        <ul className={styles.lanes}>
          {metricsByTheme("mobility").map(({ id, value, display, label }) => (
            <li key={id}>
              <p>
                <strong className="figure">{display}</strong> <span>{label}</span>
              </p>
              <div
                className={styles.ticks}
                style={{ "--share": `${value}%` } as React.CSSProperties}
                aria-hidden="true"
              />
            </li>
          ))}
        </ul>
        <p className={styles.key}>Each mark stands for one woman in a hundred.</p>

        <p className={styles.conclusion}>
          These numbers demonstrate why employment programmes need to address barriers
          beyond conventional skilling.
        </p>
      </div>
    </section>
  );
}
