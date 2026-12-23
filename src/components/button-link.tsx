import Link from "next/link";
import styles from "./button-link.module.css";

type Props = {
  href: string;
  look: "amber" | "ink" | "blue" | "outline";
  children: React.ReactNode;
};

export function ButtonLink({ href, look, children }: Props) {
  return (
    <Link href={href} className={`${styles.button} ${styles[look]}`}>
      {children}
    </Link>
  );
}
