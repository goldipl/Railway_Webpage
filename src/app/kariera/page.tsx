import type { Metadata } from "next";
import Button from "@/components/Button";
import CtaBand from "@/components/CtaBand";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import Steps from "@/components/Steps";
import { benefits, jobs, recruitmentSteps } from "@/data/careers";
import styles from "./page.module.scss";

export const metadata: Metadata = { title: "Kariera" };

function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className={styles.checks}>
      {items.map((item) => (
        <li key={item}>
          <Icon name="check" size={18} />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function CareerPage() {
  return (
    <>
      <PageHeader eyebrow="Dołącz do nas" title="Kariera">
        Szukamy inżynierów, monterów i specjalistów, którzy chcą budować kolej na kolejne dekady.
      </PageHeader>

      <section className={styles.section}>
        <SectionHeading eyebrow="Dlaczego GoldenRails" title="Praca, która zostawia ślad na mapie" />
        <ul className={styles.benefits}>
          {benefits.map((benefit) => (
            <li key={benefit.title} className={styles.benefit}>
              <span className={styles.icon}>
                <Icon name={benefit.icon} />
              </span>
              <div>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <SectionHeading eyebrow={`Otwarte rekrutacje · ${jobs.length}`} title="Aktualne oferty pracy">
          Kliknij stanowisko, aby zobaczyć zakres obowiązków i wymagania.
        </SectionHeading>
        <ul className={styles.jobs}>
          {jobs.map((job) => (
            <li key={job.id} className={styles.job}>
              <details>
                <summary>
                  <span>
                    <h3>{job.title}</h3>
                    <span className={styles.jobMeta}>
                      <span>{job.department}</span>
                      <span>{job.location}</span>
                      <span>{job.type}</span>
                    </span>
                  </span>
                  <span className={styles.chevron} aria-hidden="true">
                    <Icon name="chevron" size={20} />
                  </span>
                </summary>
                <div className={styles.jobBody}>
                  <div>
                    <h4>Zakres obowiązków</h4>
                    <CheckList items={job.duties} />
                  </div>
                  <div>
                    <h4>Wymagania</h4>
                    <CheckList items={job.requirements} />
                  </div>
                  <Button href="/kontakt">Aplikuj</Button>
                </div>
              </details>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <SectionHeading eyebrow="Rekrutacja" title="Jak wygląda proces">
          Krótko i konkretnie — od zgłoszenia do decyzji zwykle mija mniej niż miesiąc.
        </SectionHeading>
        <Steps items={recruitmentSteps} />
      </section>

      <CtaBand title="Nie widzisz oferty dla siebie?" primary={{ href: "/kontakt", label: "Napisz do nas" }}>
        Prześlij nam swoje CV — odezwiemy się, gdy pojawi się stanowisko pasujące do Twojego doświadczenia.
      </CtaBand>
    </>
  );
}
