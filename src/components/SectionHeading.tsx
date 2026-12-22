import type { ReactNode } from "react";
import styles from "./SectionHeading.module.scss";

type Props = {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
};

export default function SectionHeading({ eyebrow, title, children }: Props) {
  return (
    <div className={styles.heading}>
      {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
      <h2 className={styles.title}>{title}</h2>
      {children && <p className={styles.lead}>{children}</p>}
    </div>
  );
}
