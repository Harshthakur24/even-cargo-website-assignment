import { cityInLocalScript } from "@/content/stories";
import styles from "./local-city.module.css";

type Props = { slug: string; className?: string };

/** A city's name as its own road signs write it. */
export function LocalCity({ slug, className = "" }: Props) {
  const { lang, text } = cityInLocalScript[slug];
  return (
    <span lang={lang} className={`${styles.city} ${className}`}>
      {text}
    </span>
  );
}
