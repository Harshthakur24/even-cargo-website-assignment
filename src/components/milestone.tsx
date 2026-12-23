import styles from "./milestone.module.css";

type Props = {
  cap?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

/** A highway kilometre stone: rounded amber cap, white face, black lettering. */
export function Milestone({ cap, children, className = "" }: Props) {
  return (
    <div className={`${styles.stone} ${className}`}>
      <div className={styles.cap}>{cap}</div>
      <div className={styles.face}>{children}</div>
    </div>
  );
}
