import { partnerGroups } from "@/content/organisation";
import styles from "./partners.module.css";

export function Partners() {
  return (
    <section className={styles.partners} aria-labelledby="partners-title">
      <div className="wrap">
        <p className="section-label">Our partners</p>
        <h2 id="partners-title">Building change through partnerships.</h2>
        {partnerGroups.map(({ name, partners }) => (
          <div key={name} className={styles.group}>
            <h3>{name}</h3>
            <ul>
              {partners.map((partner) => (
                <li key={partner}>{partner}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
