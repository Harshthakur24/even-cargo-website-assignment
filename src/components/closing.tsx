import styles from "./closing.module.css";

type Props = {
  title: string;
  children: React.ReactNode;
  actions: React.ReactNode;
};

export function Closing({ title, children, actions }: Props) {
  return (
    <section className={styles.closing}>
      <div className="wrap">
        <h2>{title}</h2>
        <div className={styles.lower}>
          <div className={styles.copy}>{children}</div>
          <div className={styles.actions}>{actions}</div>
        </div>
      </div>
    </section>
  );
}
