import { mahilaRozgarMaah } from "@/content/campaigns";
import { metric } from "@/content/metrics";
import styles from "./campaign.module.css";

const number = new Intl.NumberFormat("en-IN");

export function Campaign() {
  const { editions, launched, name, stages } = mahilaRozgarMaah;
  const largest = Math.max(...editions.map((edition) => edition.womenReached));

  return (
    <section className={styles.campaign} aria-labelledby="campaign-title">
      <div className="wrap">
        <h2 id="campaign-title">{name}</h2>
        <p className={styles.promise}>
          Taking employment opportunities to women across India.
        </p>
        <p className={styles.lead}>
          Launched in {launched}, {name} is Even Cargo&rsquo;s annual pan-India
          employment mobilisation campaign. Our approach brings together three stages:
        </p>

        <ol className={styles.stages}>
          {stages.map((stage) => (
            <li key={stage.name}>
              <h3>{stage.name}</h3>
              <p>{stage.detail}</p>
            </li>
          ))}
        </ol>

        <div className={styles.reach}>
          <table>
            <caption>Women reached in each edition</caption>
            <thead>
              <tr>
                <th scope="col">Edition</th>
                <th scope="col">States</th>
                <th scope="col">Women reached</th>
              </tr>
            </thead>
            <tbody>
              {editions.map(({ atLeast, edition, states, womenReached }) => (
                <tr key={edition}>
                  <th scope="row">Edition {edition}</th>
                  <td>{states}</td>
                  <td>
                    <div className={styles.bar}>
                      <span
                        style={
                          { "--size": womenReached / largest } as React.CSSProperties
                        }
                        aria-hidden="true"
                      />
                      {number.format(womenReached)}
                      {atLeast && "+"}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className={styles.difference}>
            <h3>Reached isn&rsquo;t the same as employed</h3>
            <dl>
              <dt data-kind="reached">Women reached</dt>
              <dd>
                Contacted through community mobilisation during a campaign. The chart
                counts only this.
              </dd>
              <dt data-kind="employed">Women employed</dt>
              <dd>
                Placed in a job. We count these separately:{" "}
                {metric("women-placed").display} women placed in last-mile logistics and
                supply chain roles.
              </dd>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
