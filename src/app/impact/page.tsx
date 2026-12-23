import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { Closing } from "@/components/closing";
import { links } from "@/lib/links";
import { Agency } from "@/sections/impact/agency";
import { Campaign } from "@/sections/impact/campaign";
import { ImpactHero } from "@/sections/impact/hero";
import { Mobility } from "@/sections/impact/mobility";
import { Model } from "@/sections/impact/model";
import { Numbers } from "@/sections/impact/numbers";
import { Projects } from "@/sections/impact/projects";
import { Stories } from "@/sections/impact/stories";
import { Workplace } from "@/sections/impact/workplace";
import { localScripts } from "../fonts";

export const metadata: Metadata = {
  title: "Our impact",
  description:
    "10,821 women placed in logistics roles across 18 Indian cities: what ten years of Even Cargo's work has changed for women, families and workplaces.",
  alternates: { canonical: "/impact" },
};

export default function ImpactPage() {
  return (
    <div className={localScripts}>
      <ImpactHero />
      <Numbers />
      <Mobility />
      <Workplace />
      <Agency />
      <Model />
      <Campaign />
      <Projects />
      <Stories />
      <Closing
        title="Ten years of learning, building and opening doors for women in spaces where they were once unseen."
        actions={
          <>
            <ButtonLink href={links.partner} look="ink">
              Partner With Us
            </ButtonLink>
            <ButtonLink href={links.work} look="outline">
              Explore Our Work
            </ButtonLink>
          </>
        }
      >
        <p>
          <strong>Our journey continues.</strong>
        </p>
        <p>
          We want to take what we have learnt over the last decade and make the wider
          gig economy work for women.
        </p>
      </Closing>
    </div>
  );
}
