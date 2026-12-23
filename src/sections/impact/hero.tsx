import Image, { type StaticImageData } from "next/image";
import doorstepHandover from "@/assets/photos/doorstep-handover.jpg";
import fourRiders from "@/assets/photos/four-riders.jpg";
import kerbsideRide from "@/assets/photos/kerbside-ride.jpg";
import ridersSettingOff from "@/assets/photos/riders-setting-off.jpg";
import sortingParcels from "@/assets/photos/sorting-parcels.jpg";
import styles from "./hero.module.css";

const photos: { src: StaticImageData; alt: string }[] = [
  {
    src: ridersSettingOff,
    alt: "Four women in helmets on red and black scooters, ready to leave from a dusty truck yard",
  },
  {
    src: fourRiders,
    alt: "Four women sitting on parked scooters on a tree-lined road",
  },
  {
    src: kerbsideRide,
    alt: "A delivery associate with a backpack rides a red scooter past a painted kerb",
  },
  {
    src: doorstepHandover,
    alt: "A delivery associate in a helmet hands an envelope to a customer at a yellow door",
  },
  {
    src: sortingParcels,
    alt: "An associate checks a parcel label while colleagues sort packages",
  },
];

export function ImpactHero() {
  return (
    <section className={styles.hero}>
      <div className={`wrap ${styles.intro}`}>
        <h1>10 Years. Countless Journeys.</h1>
        <div className={styles.copy}>
          <p className={styles.lead}>
            A decade of breaking barriers, building pathways and creating opportunities
            for women.
          </p>
          <p>
            Our impact goes beyond employment numbers. It is reflected in the women who
            gained mobility, the families whose incomes improved, the workplaces that
            became more inclusive and the opportunities we helped open up.
          </p>
        </div>
      </div>
      <ul className={styles.strip} aria-label="Photographs from Even Cargo's work">
        {photos.map(({ src, alt }) => (
          <li key={src.src} style={{ flexGrow: src.width / src.height }}>
            <Image src={src} alt={alt} sizes="(max-width: 54rem) 60vw, 26vw" priority />
          </li>
        ))}
      </ul>
    </section>
  );
}
