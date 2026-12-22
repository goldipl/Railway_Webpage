import type { CSSProperties } from "react";
import type { Reference } from "@/data/references";
import styles from "./ReferenceLetter.module.scss";

type Props = {
  reference: Reference;
  // thumb: pomniejszona kartka o stałych proporcjach A4; full: czytelny list do podglądu
  variant?: "thumb" | "full";
};

export default function ReferenceLetter({ reference: r, variant = "full" }: Props) {
  return (
    <div className={`${styles.paper} ${styles[variant]}`}>
      <article className={styles.letter} style={{ "--brand": r.color } as CSSProperties}>
        <header className={styles.head}>
          <span className={`${styles.mark} ${styles[r.mark]}`} aria-hidden="true">
            <span>{r.initials}</span>
          </span>
          <span className={styles.org}>
            <strong>{r.company}</strong>
            <span>{r.industry}</span>
          </span>
        </header>

        <p className={styles.date}>
          {r.city}, {r.date}
        </p>
        <p className={styles.title}>Referencje</p>
        <p className={styles.subject}>
          <strong>Dotyczy:</strong> {r.project}
        </p>

        <div className={styles.body}>
          {r.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>

        <div className={styles.closing}>
          <p>Z poważaniem,</p>
          <p className={styles.signature} aria-hidden="true">
            {r.signatory}
          </p>
          <p className={styles.name}>{r.signatory}</p>
          <p className={styles.role}>{r.role}</p>
        </div>

        <footer className={styles.foot}>
          {r.company} · {r.city}
        </footer>
      </article>
    </div>
  );
}
