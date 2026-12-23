import { projects } from "@/content/organisation";
import styles from "./projects.module.css";

export function Projects() {
  return (
    <section id="projects" className={styles.projects} aria-labelledby="projects-title">
      <div className="wrap">
        <div className={styles.intro}>
          <div>
            <p className="section-label">Institutionalising inclusion</p>
            <h2 id="projects-title">
              Equipping organisations to absorb more women into the workforce.
            </h2>
          </div>
          <p>
            Over the years, our work has expanded beyond direct employment to supporting
            organisations in building more inclusive workplaces.
          </p>
        </div>
        <ol className={styles.list}>
          {projects.map(({ partner, summary, title, year }) => (
            <li key={partner}>
              <p className={`figure ${styles.year}`}>{year}</p>
              <div>
                <h3>{partner}</h3>
                <p className={styles.title}>{title}</p>
              </div>
              <p>{summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
