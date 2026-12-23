import Image from "next/image";
import doorstepHandover from "@/assets/photos/doorstep-handover.jpg";
import { metric } from "@/content/metrics";
import styles from "./workplace.module.css";

export function Workplace() {
  const losses = metric("loss-reduction");
  const success = metric("delivery-success");
  const customers = metric("customer-preference");

  return (
    <section className={styles.workplace} aria-labelledby="workplace-title">
      <div className="wrap">
        <p className="section-label">
          When women enter the workforce, workplaces change
        </p>
        <h2 id="workplace-title">We gathered the data. The data made the case.</h2>
        <p className={styles.lead}>
          Our experience across delivery operations showed measurable changes when women
          entered the workforce.
        </p>

        <div className={styles.findings}>
          <div className={styles.customers}>
            <p>
              <strong className="figure">{customers.display}</strong>{" "}
              <span>{customers.label}</span>
            </p>
            <Doors open={customers.value * 10} />
          </div>
          <Image
            src={doorstepHandover}
            alt="A delivery associate in a helmet hands an envelope to a customer at a yellow door"
            sizes="(max-width: 54rem) 100vw, 560px"
            placeholder="blur"
          />
          <p>
            <strong className="figure">{losses.display}</strong>{" "}
            <span>{losses.label}</span>
          </p>
          <p>
            <strong className="figure">{success.display}</strong>{" "}
            <span>{success.label}</span>
          </p>
        </div>

        <p className={styles.conclusion}>
          These findings illustrate the contribution women can make to operational
          performance and workplace culture.
        </p>
      </div>
    </section>
  );
}

function Doors({ open }: { open: number }) {
  return (
    <svg className={styles.doors} viewBox="0 0 538 92" aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i} transform={`translate(${i * 54 + 2} 2)`}>
          {i < open ? (
            <>
              <path className={styles.light} d="M0 0H46V88H0Z" />
              <path className={styles.leaf} d="M0 0 17 9V79L0 88Z" />
              <circle className={styles.handle} cx="13" cy="46" r="1.8" />
            </>
          ) : (
            <>
              <path className={styles.shut} d="M0 0H46V88H0Z" />
              <circle className={styles.shutHandle} cx="38" cy="46" r="2.2" />
            </>
          )}
        </g>
      ))}
    </svg>
  );
}
