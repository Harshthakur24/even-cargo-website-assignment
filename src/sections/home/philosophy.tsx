import styles from "./philosophy.module.css";

export function Philosophy() {
  return (
    <section className={styles.philosophy} aria-labelledby="philosophy-title">
      <div className="wrap">
        <div className={styles.intro}>
          <h2 id="philosophy-title">Our philosophy</h2>
          <p>
            We believe that training alone cannot create sustainable employment. Women
            need access to mobility, relevant skills and actual employment
            opportunities.
          </p>
        </div>

        <div className={styles.sum}>
          <div>
            <h3>Mobility</h3>
            <p>Making transportation and mobility accessible to women.</p>
          </div>
          <span className={styles.sign} role="img" aria-label="plus">
            +
          </span>
          <div>
            <h3>Skills</h3>
            <p>
              Building capabilities relevant to today&rsquo;s and tomorrow&rsquo;s
              workforce.
            </p>
          </div>
          <span className={styles.sign} role="img" aria-label="equals">
            =
          </span>
          <div className={styles.result}>
            <h3>Dignified Livelihoods</h3>
            <p>Connecting women to meaningful employment and income opportunities.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
