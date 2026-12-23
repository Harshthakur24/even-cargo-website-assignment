import { ButtonLink } from "@/components/button-link";
import { Closing } from "@/components/closing";
import { JsonLd } from "@/components/json-ld";
import { Decade } from "@/sections/home/decade";
import { Hero } from "@/sections/home/hero";
import { Journey } from "@/sections/home/journey";
import { NextChapter } from "@/sections/home/next-chapter";
import { Partners } from "@/sections/home/partners";
import { Philosophy } from "@/sections/home/philosophy";
import { Work } from "@/sections/home/work";
import { links } from "@/lib/links";

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <Hero />
      <Decade />
      <Journey />
      <Philosophy />
      <Work />
      <NextChapter />
      <Partners />
      <Closing
        title="The future of work must work for women."
        actions={
          <>
            <ButtonLink href={links.partner} look="ink">
              Partner With Us
            </ButtonLink>
            <ButtonLink href={links.contact} look="outline">
              Get In Touch
            </ButtonLink>
          </>
        }
      >
        <p>Join us in creating a more inclusive and accessible employment ecosystem.</p>
      </Closing>
    </>
  );
}
