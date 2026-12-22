"use client";

import { useRef, useState } from "react";
import { type Reference, references } from "@/data/references";
import ReferenceLetter from "./ReferenceLetter";
import styles from "./ReferenceGallery.module.scss";

export default function ReferenceGallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Reference | null>(null);

  const open = (ref: Reference) => {
    setActive(ref);
    dialogRef.current?.showModal();
  };

  return (
    <>
      <ul className={styles.grid}>
        {references.map((ref) => (
          <li key={ref.id} className={styles.item}>
            <article className={styles.card}>
              <div className={styles.thumb} aria-hidden="true">
                <ReferenceLetter reference={ref} variant="thumb" />
                <span className={styles.zoom}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                    <path d="m20 20-4-4M11 8v6M8 11h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
              </div>
              <div className={styles.caption}>
                <h2>{ref.company}</h2>
                <p>{ref.project}</p>
                <span className={styles.meta}>
                  {ref.city} · {ref.date.slice(-4)}
                </span>
              </div>
              {/* Przycisk rozciągnięty na całą kartę — klik w dowolnym miejscu otwiera podgląd */}
              <button
                type="button"
                className={styles.open}
                aria-label={`Powiększ list referencyjny: ${ref.company}`}
                onClick={() => open(ref)}
              />
            </article>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label={active ? `List referencyjny — ${active.company}` : undefined}
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
      >
        {active && (
          <figure className={styles.figure}>
            <div className={styles.scroller}>
              <ReferenceLetter reference={active} />
            </div>
            <figcaption>
              <strong>{active.company}</strong> · {active.project}
            </figcaption>
            <button
              type="button"
              className={styles.close}
              aria-label="Zamknij podgląd"
              onClick={() => dialogRef.current?.close()}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </figure>
        )}
      </dialog>
    </>
  );
}
