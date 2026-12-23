import { cities } from "@/content/cities";
import indiaMap from "@/content/india-map.json";
import { metric } from "@/content/metrics";
import { project } from "@/lib/india-projection";
import { CityMap } from "./city-map";
import styles from "./numbers.module.css";

export function Numbers() {
  const placed = metric("women-placed");
  const income = metric("family-income-growth");
  const retention = metric("retention");
  const footprint = metric("cities");

  const present = new Set(cities.map((city) => city.stateId));
  const pins = cities.map(({ slug, name, state, latitude, longitude }) => ({
    slug,
    name,
    state,
    ...project(latitude, longitude),
  }));

  return (
    <section className={styles.numbers} aria-labelledby="numbers-title">
      <div className="wrap">
        <h2 id="numbers-title">Our impact by the numbers</h2>

        <div className={styles.headline}>
          <p className={styles.placed}>
            <strong className="figure">{placed.display}</strong>{" "}
            <span>{placed.label}</span>
          </p>
          <p>
            <strong className="figure">{income.display}</strong>{" "}
            <span>{income.label}</span>
          </p>
          <p>
            <strong className="figure">{retention.display}</strong>{" "}
            <span>{retention.label}</span>
          </p>
        </div>

        <div className={styles.footprint}>
          <CityMap
            viewBox={indiaMap.viewBox}
            pins={pins}
            outline={indiaMap.states.map(({ id, d }) => (
              <path
                key={id}
                d={d}
                className={present.has(id) ? styles.present : undefined}
              />
            ))}
          >
            <h3 className={styles.cities}>
              <span className="figure">{footprint.display}</span> Cities
            </h3>
            <p>{footprint.label}</p>
            <p className={styles.note}>
              {cities.length} of the {footprint.value} are marked here.
            </p>
          </CityMap>
        </div>
      </div>
    </section>
  );
}
