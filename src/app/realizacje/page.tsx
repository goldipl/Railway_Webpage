import type { Metadata } from "next";
import Image from "next/image";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";
import RouteMap from "@/components/RouteMap";
import SectionHeading from "@/components/SectionHeading";
import featuredImage from "@/assets/yellow-train.jpg";
import { featuredProject, type Project, projects } from "@/data/projects";
import { routeStops } from "@/data/site";
import styles from "./page.module.scss";

export const metadata: Metadata = { title: "Realizacje" };

// Wszystkie etapy jak przystanki — te z zakresu projektu świecą na złoto
function Scope({ scope }: { scope: Project["scope"] }) {
  return (
    <ul className={styles.scope} aria-label="Zakres prac">
      {routeStops.map((stop) => {
        const on = scope.includes(stop);
        return (
          <li key={stop} className={on ? styles.on : undefined} aria-hidden={on ? undefined : true}>
            {stop}
          </li>
        );
      })}
    </ul>
  );
}

function Metrics({ metrics }: { metrics: Project["metrics"] }) {
  return (
    <dl className={styles.metrics}>
      {metrics.map((m) => (
        <div key={m.label}>
          <dt>{m.label}</dt>
          <dd>{m.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <PageHeader eyebrow="Portfolio" title="Realizacje">
        Wybrane inwestycje z ostatnich lat — od bocznic portowych po modernizacje całych linii, prowadzone od pierwszej
        koncepcji aż po odbiór.
      </PageHeader>

      <section className={styles.featured} aria-labelledby="featured-title">
        <div className={styles.featuredMedia}>
          <Image
            src={featuredImage}
            alt="Pociąg na zmodernizowanej linii regionalnej"
            placeholder="blur"
            sizes="(min-width: 900px) 640px, 100vw"
          />
          <span className={styles.badge}>Wyróżniona realizacja</span>
        </div>
        <div className={styles.featuredBody}>
          <span className={styles.meta}>
            {featuredProject.region} · {featuredProject.years}
          </span>
          <h2 id="featured-title">{featuredProject.title}</h2>
          <p className={styles.client}>Dla: {featuredProject.client}</p>
          <p className={styles.summary}>{featuredProject.summary}</p>
          <Scope scope={featuredProject.scope} />
          <Metrics metrics={featuredProject.metrics} />
        </div>
      </section>

      <section className={styles.section}>
        <SectionHeading eyebrow="Wybrane projekty" title="Kolejne odcinki naszej trasy">
          Projektujemy, budujemy, wdrażamy sterowanie i utrzymujemy sieć — w każdym regionie kraju.
        </SectionHeading>

        <ul className={styles.grid}>
          {projects.map((project) => (
            <li key={project.slug} className={styles.item}>
              <article className={styles.card}>
                <div className={styles.map}>
                  <RouteMap points={project.route} />
                  <span className={styles.years}>{project.years}</span>
                </div>
                <div className={styles.cardBody}>
                  <span className={styles.meta}>{project.region}</span>
                  <h3>{project.title}</h3>
                  <p className={styles.client}>{project.client}</p>
                  <p className={styles.summary}>{project.summary}</p>
                  <Scope scope={project.scope} />
                  <Metrics metrics={project.metrics} />
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand
        title="Planujesz inwestycję kolejową?"
        primary={{ href: "/kontakt", label: "Porozmawiajmy" }}
        secondary={{ href: "/referencje", label: "Zobacz referencje" }}
      >
        Opowiedz nam o swoim projekcie — przygotujemy koncepcję, harmonogram i wycenę.
      </CtaBand>
    </>
  );
}
