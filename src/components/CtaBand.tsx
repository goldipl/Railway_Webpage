import type { ReactNode } from "react";
import Button from "./Button";
import styles from "./CtaBand.module.scss";

type Link = { href: string; label: string };

type Props = {
  title: string;
  children: ReactNode;
  primary: Link;
  secondary?: Link;
};

export default function CtaBand({ title, children, primary, secondary }: Props) {
  return (
    <section className={styles.wrap}>
      <div className={styles.panel}>
        <span className={styles.rail} aria-hidden="true" />
        <h2>{title}</h2>
        <p>{children}</p>
        <div className={styles.actions}>
          <Button href={primary.href}>{primary.label}</Button>
          {secondary && (
            <Button href={secondary.href} variant="glass">
              {secondary.label}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
