import Image from "next/image";
import ridersSettingOff from "@/assets/photos/riders-setting-off.jpg";
import { ButtonLink } from "@/components/button-link";
import { Kerb } from "@/components/kerb";
import { LoopingVideo } from "@/components/looping-video";
import { links } from "@/lib/links";
import styles from "./hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className="wrap">
        <h1 className={styles.title}>
          <span>Empowering Women.</span> <span>Delivering Change.</span>
        </h1>
        <div className={styles.lower}>
          <div className={styles.copy}>
            <p className={styles.tagline}>Making the Gig Economy Work for Women.</p>
            <p>
              Since 2016, we have been working to create dignified employment
              opportunities for women in India&rsquo;s logistics and delivery ecosystem.
            </p>
            <p>
              We believe every woman deserves the opportunity to work, earn and build an
              independent future.
            </p>
            <div className={styles.actions}>
              <ButtonLink href={links.work} look="amber">
                Explore Our Work
              </ButtonLink>
              <ButtonLink href={links.partner} look="outline">
                Partner With Us
              </ButtonLink>
            </div>
          </div>
          <div className={styles.pictures}>
            <Image
              className={styles.photo}
              src={ridersSettingOff}
              alt="Four women in helmets on red and black scooters, ready to leave from a dusty truck yard"
              sizes="(max-width: 54rem) 40vw, 270px"
              placeholder="blur"
              priority
            />
            <div className={styles.film}>
              <LoopingVideo
                name="ride"
                label="An Even Cargo delivery associate in a helmet riding a red scooter through city traffic"
              />
            </div>
          </div>
        </div>
      </div>
      <Kerb />
    </section>
  );
}
