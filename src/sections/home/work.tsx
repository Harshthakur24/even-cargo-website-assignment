import Image from "next/image";
import Link from "next/link";
import sortingParcels from "@/assets/photos/sorting-parcels.jpg";
import ridingLesson from "@/assets/photos/riding-lesson.jpg";
import { projects } from "@/content/organisation";
import { links } from "@/lib/links";
import styles from "./work.module.css";

export function Work() {
  return (
    <section id="our-work" className={styles.work} aria-labelledby="work-title">
      <div className="wrap">
        <p className="section-label">What we do</p>
        <h2 id="work-title">Creating pathways from skills to employment.</h2>

        <div className={styles.row}>
          <h3>Employment &amp; Platform Economy</h3>
          <p>
            Connecting women with employment opportunities across logistics, delivery
            and the wider gig economy.
          </p>
          <Image
            src={sortingParcels}
            alt="An Even Cargo associate checks a parcel label with two colleagues, surrounded by packages"
            sizes="(max-width: 54rem) 100vw, 360px"
            placeholder="blur"
          />
        </div>

        <div className={styles.row}>
          <h3>Mobility &amp; Skills</h3>
          <p>Building women&rsquo;s access to mobility and industry-relevant skills.</p>
          <Image
            src={ridingLesson}
            alt="Trainees in helmets and numbered bibs gather around an instructor seated on a white scooter"
            sizes="(max-width: 54rem) 100vw, 360px"
            placeholder="blur"
          />
        </div>

        <div className={styles.row}>
          <h3>Advisory &amp; Ecosystem Development</h3>
          <p>
            Working with governments, development institutions and businesses to develop
            inclusive workforce strategies and scalable employment models.
          </p>
          <ul className={styles.projects}>
            {projects.map(({ partner, year }) => (
              <li key={partner}>
                <Link href={links.projects}>
                  <span>{partner}</span> <span>{year}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
