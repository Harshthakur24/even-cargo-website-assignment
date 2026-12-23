import { Milestone } from "@/components/milestone";
import styles from "./journey.module.css";

export function Journey() {
  return (
    <section className={styles.journey} aria-labelledby="journey-title">
      <div className="wrap">
        <p className="section-label">Our journey</p>
        <h2 id="journey-title">
          From a bold idea in 2016 to a bigger ambition for the future.
        </h2>
      </div>

      <div className={styles.route}>
        <Road />
        <ol className={`wrap ${styles.eras}`}>
          <li>
            <RoadPiece />
            <Milestone className={styles.stone}>
              <span className={styles.years}>
                2016
                <br />
                &ndash;2025
              </span>
            </Milestone>
            <h3>Breaking barriers in logistics.</h3>
            <p>
              Building pathways for women in last-mile delivery, mobility and logistics.
            </p>
          </li>
          <li>
            <RoadPiece opensOut />
            <Milestone className={styles.stone}>
              <span className={styles.years}>
                2026
                <br />
                onwards
              </span>
            </Milestone>
            <h3>Making the Gig Economy Work for Women.</h3>
            <p>
              Taking our experience beyond logistics to address the larger barriers that
              prevent women from accessing employment opportunities in the gig economy.
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}

// One lane until 2026, then it opens out.
const lanes = [10, 55, 100, 145, 190];

function Road() {
  return (
    <svg
      className={styles.road}
      viewBox="0 0 1200 200"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0 100H640" />
      {lanes.map((y) => (
        <path key={y} d={`M640 100C800 100 820 ${y} 1000 ${y}H1200`} />
      ))}
    </svg>
  );
}

/** On narrow screens each era has its own stretch of road. */
function RoadPiece({ opensOut = false }) {
  return (
    <svg
      className={styles.piece}
      viewBox="0 0 400 200"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {opensOut ? (
        lanes.map((y) => (
          <path key={y} d={`M0 100H120C230 100 230 ${y} 320 ${y}H400`} />
        ))
      ) : (
        <path d="M0 100H400" />
      )}
    </svg>
  );
}
