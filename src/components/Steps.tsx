import styles from "./Steps.module.scss";

type Props = {
  items: readonly { title: string; text: string }[];
};

// Kolejne etapy jako przystanki na torze — poziomo na desktopie, pionowo na telefonie.
export default function Steps({ items }: Props) {
  return (
    <ol className={styles.steps}>
      {items.map((step, i) => (
        <li key={step.title} className={styles.step}>
          <span className={styles.dot} aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
