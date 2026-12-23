import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { localScripts } from "@/app/fonts";
import { Kerb } from "@/components/kerb";
import { LocalCity } from "@/components/local-city";
import { Milestone } from "@/components/milestone";
import { cities } from "@/content/cities";
import type { Story } from "@/content/schemas";
import { isPublished, stories } from "@/content/stories";
import { links } from "@/lib/links";
import styles from "./story.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return stories.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { story } = find((await params).slug);
  return {
    title: `${story.name}, ${story.city}`,
    description:
      story.quote ?? `${story.name}’s story, from Even Cargo in ${story.city}.`,
    alternates: { canonical: links.story(story.slug) },
    // Nothing for a search engine to show until her story is here.
    robots: isPublished(story) ? undefined : { index: false },
  };
}

export default async function StoryPage({ params }: Props) {
  const { story, previous, next } = find((await params).slug);
  const { name, narrative, photo, quote } = story;
  const { state } = cities.find((city) => city.slug === story.citySlug)!;

  return (
    <article className={localScripts}>
      <header className={styles.top}>
        <div className={`wrap ${styles.grid}`}>
          {photo ? (
            <div className={styles.photo}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                priority
                sizes="(max-width: 54rem) 90vw, 440px"
              />
            </div>
          ) : (
            <Milestone
              className={styles.stone}
              cap={<LocalCity slug={story.citySlug} className={styles.city} />}
            >
              <span aria-hidden="true">{story.city}</span>
            </Milestone>
          )}

          <div className={styles.intro}>
            <Link href={links.stories}>Women&rsquo;s stories</Link>
            <h1>{name}</h1>
            <p className={styles.place}>
              {story.city}
              {state !== story.city && `, ${state}`}
            </p>
            {quote ? (
              <blockquote>&ldquo;{quote}&rdquo;</blockquote>
            ) : (
              <p className={styles.waiting}>
                {name}&rsquo;s portrait, story and quote are in Even Cargo&rsquo;s
                coffee-table book. They will be published here, in her own words, once
                they have been supplied.
              </p>
            )}
          </div>
        </div>
      </header>
      <Kerb />

      {narrative && (
        <div className={`wrap ${styles.narrative}`}>
          {narrative.split(/\n{2,}/).map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      )}

      <nav className={styles.more} aria-label="More stories">
        <div className="wrap">
          <Neighbour story={previous} label="Previous" />
          <Neighbour story={next} label="Next" />
        </div>
      </nav>
    </article>
  );
}

function Neighbour({ story, label }: { story: Story; label: string }) {
  return (
    <Link href={links.story(story.slug)}>
      <span>{label}</span>
      <strong>{story.name}</strong>
      <span>{story.city}</span>
    </Link>
  );
}

/** The story and the ones either side of it, looping round at the ends. */
function find(slug: string) {
  const index = stories.findIndex((story) => story.slug === slug);
  if (index === -1) notFound();
  return {
    story: stories[index],
    previous: stories.at(index - 1)!,
    next: stories[(index + 1) % stories.length],
  };
}
