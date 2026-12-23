import { RoadWithRider } from "./road-with-rider";
import styles from "./model.module.css";

const steps = [
  {
    text: "Identification and mobilisation of women from resource-poor communities.",
    sign: (
      <>
        <circle cx="32" cy="19" r="6.5" />
        <path d="M20 48c0-13 5-19 12-19s12 6 12 19z" />
        <circle cx="13.5" cy="26" r="4.8" />
        <path d="M4.5 48c0-10 3.5-14.5 9-14.5 2.2 0 4.2.8 5.7 2.300C17.3 39 16.5 43 16.5 48z" />
        <circle cx="50.5" cy="26" r="4.8" />
        <path d="M59.5 48c0-10-3.5-14.5-9-14.5-2.2 0-4.2.8-5.7 2.300C46.7 39 47.5 43 47.5 48z" />
      </>
    ),
  },
  {
    text: "Needs assessment and skill mapping.",
    sign: (
      <>
        <path d="M18 15h7v-3a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3h7v38H18z" />
        <path className={styles.cut} d="m23 27 3 3 5-6M35 28h7M23 40l3 3 5-6M35 41h7" />
      </>
    ),
  },
  {
    text: "Mobility and driving training.",
    sign: (
      <>
        <path d="M8 42c-1-8 5-13 13-13h12c1 6 3 8 7 8h2l-4-18h-6v-5h10l7 25a8 8 0 0 0-8 6H26a8.5 8.5 0 0 0-17-1z" />
        <circle cx="17.5" cy="46" r="5" />
        <circle cx="49" cy="46" r="5" />
      </>
    ),
  },
  {
    text: "Logistics and industry-specific training.",
    sign: (
      <>
        <path d="M12 24h40v27H12zM15 13h34l3 9H12z" />
        <path className={styles.cut} d="M32 12v21M19 44h9" />
      </>
    ),
  },
  {
    text: "Soft skills and self-defence training.",
    sign: (
      <>
        <circle cx="25" cy="13" r="5.5" />
        <path
          className={styles.limb}
          d="M27 24l3 14M27 25h24M27 25l-11 7M30 38 17 53M30 38l11 5 4 10"
        />
      </>
    ),
  },
  {
    text: "Employer matching, onboarding and post-placement support.",
    sign: (
      <>
        <path className={styles.strap} d="M24 8l8 12 8-12" />
        <path d="M17 20h30v34H17z" />
        <circle className={styles.hole} cx="32" cy="31" r="5" />
        <path className={styles.hole} d="M23 47c0-6 4-9 9-9s9 3 9 9z" />
      </>
    ),
  },
];

export function Model() {
  return (
    <section className={styles.model} aria-labelledby="model-title">
      <div className="wrap">
        <p className="section-label">Our employment model</p>
        <h2 id="model-title">
          From being unemployed and underconfident to skilled, employed and confident.
        </h2>
        <p className={styles.lead}>Our approach brings together:</p>
      </div>

      <div className={styles.route}>
        <RoadWithRider />
        <ol className={`wrap ${styles.steps}`}>
          {steps.map(({ text, sign }, i) => (
            <li key={text}>
              <div className={styles.post}>
                <svg viewBox="0 0 64 64" aria-hidden="true">
                  {sign}
                </svg>
              </div>
              <p>
                <strong>{i + 1}</strong> <span>{text}</span>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
