import type { Metadata } from "next";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";
import { contact } from "@/data/site";
import styles from "./page.module.scss";

export const metadata: Metadata = { title: "Kontakt" };

export default function ContactPage() {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <>
      <PageHeader eyebrow="Porozmawiajmy" title="Kontakt">
        Masz pytanie o projekt, współpracę lub ofertę? Odwiedź nas lub napisz — odpowiadamy szybko.
      </PageHeader>

      <section className={styles.layout}>
        <div className={styles.info}>
          <div className={styles.item}>
            <span className={styles.icon}>
              <Icon name="pin" />
            </span>
            <div>
              <h2>Biuro</h2>
              <p>{contact.address}</p>
            </div>
          </div>
          <div className={styles.item}>
            <span className={styles.icon}>
              <Icon name="clock" />
            </span>
            <div>
              <h2>Godziny pracy</h2>
              <p>{contact.hours}</p>
            </div>
          </div>
        </div>

        <div className={styles.map}>
          <iframe src={mapSrc} title={`Mapa — ${contact.address}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>
    </>
  );
}
