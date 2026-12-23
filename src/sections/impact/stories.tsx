import Image from "next/image";
import Link from "next/link";
import { LocalCity } from "@/components/local-city";
import { Milestone } from "@/components/milestone";
import type { Story } from "@/content/schemas";
import { isPublished, stories } from "@/content/stories";
import { links } from "@/lib/links";
import { Roadside } from "./roadside";
import styles from "./stories.module.css";

export function Stories() {
  return (
    <section id="stories" className={styles.stories} aria-labelledby="stories-title">
      <div className={`wrap ${styles.intro}`}>
        <h2 id="stories-title">Every number has a story.</h2>
        {!stories.every(isPublished) && (
          <p>
            Eleven women from our coffee-table book. Their portraits, narratives and
            quotes will be added here, in their own words.
          </p>
        )}
      </div>

      <Roadside label="Women's stories">
        {stories.map((story) => (
          <li key={story.slug} id={`story-${story.slug}`}>
            <StoryStone story={story} />
            {story.quote && <blockquote>&ldquo;{story.quote}&rdquo;</blockquote>}
          </li>
        ))}
      </Roadside>
    </section>
  );
}

function StoryStone({ story }: { story: Story }) {
  return (
    <Milestone
      className={styles.stone}
      cap={
        story.photo ? (
          <Image src={story.photo.src} alt={story.photo.alt} width={260} height={210} />
        ) : (
          <LocalCity slug={story.citySlug} className={styles.local} />
        )
      }
    >
      <h3>
        <Link href={links.story(story.slug)}>{story.name}</Link>
      </h3>
      <p>{story.city}</p>
    </Milestone>
  );
}
