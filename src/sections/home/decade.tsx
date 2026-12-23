import Image from "next/image";
import fourRiders from "@/assets/photos/four-riders.jpg";
import teamMural from "@/assets/photos/team-mural.jpg";
import styles from "./decade.module.css";

export function Decade() {
  return (
    <section className={styles.decade}>
      <div className={`wrap ${styles.intro}`}>
        <h2>Ten years. Countless journeys.</h2>
        <div className={styles.copy}>
          <p className={styles.refrain}>
            A decade of breaking barriers. A decade of building pathways. A decade of
            moving women forward.
          </p>
          <p>
            Started in 2016 as India&rsquo;s first all-women logistics company, Even
            Cargo set out to challenge traditional assumptions about women&rsquo;s
            participation in logistics and delivery.
          </p>
          <p>
            Over the last ten years, we have built pathways for women to access
            mobility, skills and employment, working across cities and communities in
            India.
          </p>
        </div>
      </div>

      <div className={`wrap ${styles.numbers}`}>
        <p className={styles.women}>
          <strong className="figure">10,000+</strong> <span>Women employed</span>
        </p>
        <Image
          className={styles.team}
          src={teamMural}
          alt="A dozen Even Cargo riders in black T-shirts lined up behind their scooters in front of a painted wall"
          sizes="(max-width: 54rem) 100vw, 640px"
          placeholder="blur"
        />
        <p className={styles.cities}>
          <strong className="figure">18</strong> <span>Cities across India</span>
        </p>
        <p className={styles.years}>
          <strong className="figure">10 Years</strong>{" "}
          <span>Of creating opportunities for women</span>
        </p>
        <Image
          className={styles.riders}
          src={fourRiders}
          alt="Four women sitting on parked scooters on a tree-lined road, smiling at the camera"
          sizes="(max-width: 54rem) 100vw, 470px"
          placeholder="blur"
        />
      </div>
    </section>
  );
}
