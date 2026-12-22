import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import Stats from "@/components/Stats";
import Steps from "@/components/Steps";
import { audiences, cooperationModels, cooperationSteps } from "@/data/partnership";
import styles from "./page.module.scss";

export const metadata: Metadata = { title: "Współpraca" };

export default function PartnershipPage() {
  return (
    <>
      <PageHeader eyebrow="Dla partnerów" title="Współpraca">
        Pracujemy z zarządcami infrastruktury, samorządami, przewoźnikami i firmami logistycznymi — jako generalny
        wykonawca, projektant albo partner utrzymaniowy.
      </PageHeader>

      <section className={styles.section}>
        <SectionHeading eyebrow="Dla kogo" title="Partnerzy, z którymi budujemy kolej" />
        <ul className={styles.audiences}>
          {audiences.map((audience) => (
            <li key={audience.title} className={styles.audience}>
              <span className={styles.icon}>
                <Icon name={audience.icon} size={24} />
              </span>
              <h3>{audience.title}</h3>
              <p>{audience.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <SectionHeading eyebrow="Modele współpracy" title="Dopasujemy się do Twojej inwestycji">
          Możemy poprowadzić całe przedsięwzięcie albo wesprzeć Twój zespół w wybranym zakresie.
        </SectionHeading>
        <div className={styles.models}>
          {cooperationModels.map((model, i) => (
            <article key={model.title} className={styles.model}>
              <span className={styles.index}>{String(i + 1).padStart(2, "0")}</span>
              <h3>{model.title}</h3>
              <p>{model.text}</p>
              <ul>
                {model.points.map((point) => (
                  <li key={point}>
                    <Icon name="check" size={18} />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <SectionHeading eyebrow="Krok po kroku" title="Jak wygląda współpraca">
          Od pierwszej rozmowy do odbioru — z jasnym harmonogramem i stałym kontaktem.
        </SectionHeading>
        <Steps items={cooperationSteps} />
      </section>

      <Stats />

      <CtaBand
        title="Zaproś nas do swojego projektu"
        primary={{ href: "/kontakt", label: "Skontaktuj się" }}
        secondary={{ href: "/realizacje", label: "Zobacz realizacje" }}
      >
        Odpowiadamy na zapytania ofertowe i przetargi, chętnie dołączamy też do konsorcjów.
      </CtaBand>
    </>
  );
}
