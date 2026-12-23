import styles from "./philosophy.module.css";

export function Philosophy() {
  return (
    <section className={styles.philosophy} aria-labelledby="philosophy-title">
      <div className="wrap">
        <p className="section-label">Our philosophy</p>
        <h2 id="philosophy-title" className={styles.sum}>
          Mobility <span>+</span> Skills <span>=</span>{" "}
          <strong>Dignified Livelihoods</strong>
        </h2>
        <p className={styles.belief}>
          We believe that training alone cannot create sustainable employment. Women
          need access to mobility, relevant skills and actual employment opportunities.
        </p>

        <dl className={styles.terms}>
          <div>
            <dt>Mobility</dt>
            <dd>Making transportation and mobility accessible to women.</dd>
          </div>
          <div>
            <dt>Skills</dt>
            <dd>
              Building capabilities relevant to today&rsquo;s and tomorrow&rsquo;s
              workforce.
            </dd>
          </div>
          <div>
            <dt>Dignified Livelihoods</dt>
            <dd>Connecting women to meaningful employment and income opportunities.</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
