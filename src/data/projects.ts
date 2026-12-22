import type { routeStops } from "./site";

// Przykładowe realizacje — klienci są fikcyjni (treść demonstracyjna).

type Scope = (typeof routeStops)[number];

type Metric = { value: string; label: string };

export type Project = {
  slug: string;
  title: string;
  region: string;
  client: string;
  years: string;
  scope: readonly Scope[];
  summary: string;
  metrics: readonly Metric[];
  // Schematyczny przebieg trasy w układzie 200 × 120 — kolejne punkty to przystanki
  route: readonly (readonly [number, number])[];
};

export const featuredProject: Omit<Project, "route"> = {
  slug: "linia-regionalna",
  title: "Modernizacja linii regionalnej",
  region: "Dolny Śląsk",
  client: "Nadodrzańska Kolej Regionalna",
  years: "2023–2024",
  scope: ["Projekt", "Budowa", "Sterowanie", "Serwis"],
  summary:
    "Kompleksowa modernizacja 32-kilometrowego odcinka: nowa nawierzchnia, przebudowa sześciu przystanków i komputerowe urządzenia srk. Wszystkie prace prowadziliśmy przy utrzymaniu ruchu pociągów, a po odbiorze przejęliśmy utrzymanie linii.",
  metrics: [
    { value: "32 km", label: "nowego toru" },
    { value: "160 km/h", label: "prędkość docelowa" },
    { value: "6", label: "nowych przystanków" },
  ],
};

export const projects: readonly Project[] = [
  {
    slug: "bocznica-portowa",
    title: "Bocznica portowa i tory postojowe",
    region: "Pomorze",
    client: "Port Logistyczny Zatoka",
    years: "2024",
    scope: ["Projekt", "Budowa"],
    summary: "Układ torów przy nabrzeżu dla pociągów o długości 750 m — zaprojektowany i wybudowany bez wstrzymywania przeładunków.",
    metrics: [
      { value: "8,5 km", label: "torów" },
      { value: "14", label: "rozjazdów" },
      { value: "750 m", label: "długość składu" },
    ],
    route: [
      [14, 96],
      [58, 88],
      [96, 62],
      [138, 56],
      [186, 30],
    ],
  },
  {
    slug: "terminal-przeladunkowy",
    title: "Przebudowa terminala przeładunkowego",
    region: "Wielkopolska",
    client: "Torlink Logistics",
    years: "2022–2023",
    scope: ["Projekt", "Budowa"],
    summary: "Sześć torów ładunkowych, nowy układ rozjazdów wjazdowych oraz odwodnienie i oświetlenie placu na czynnym terminalu.",
    metrics: [
      { value: "6", label: "torów ładunkowych" },
      { value: "4,2 ha", label: "placu" },
      { value: "11 mies.", label: "realizacji" },
    ],
    route: [
      [12, 40],
      [60, 40],
      [100, 70],
      [150, 72],
      [188, 94],
    ],
  },
  {
    slug: "srk-stacja-rozrzadowa",
    title: "Komputerowe srk na stacji rozrządowej",
    region: "Mazowsze",
    client: "Mazowiecki Węzeł Towarowy",
    years: "2025",
    scope: ["Sterowanie"],
    summary: "Nowa nastawnia, 86 zwrotnic i integracja z lokalnym centrum sterowania — przełączenie systemu w jeden weekend.",
    metrics: [
      { value: "86", label: "zwrotnic" },
      { value: "1", label: "nowa nastawnia" },
      { value: "48 h", label: "przełączenie" },
    ],
    route: [
      [12, 62],
      [52, 62],
      [84, 34],
      [124, 34],
      [156, 62],
      [190, 62],
    ],
  },
  {
    slug: "utrzymanie-linii-gorskiej",
    title: "Utrzymanie linii górskiej",
    region: "Małopolska",
    client: "Kolej Podgórska",
    years: "od 2022",
    scope: ["Serwis"],
    summary: "Diagnostyka toru, przeglądy obiektów inżynieryjnych i zimowe utrzymanie rozjazdów na 120 km linii w trudnym terenie.",
    metrics: [
      { value: "120 km", label: "sieci" },
      { value: "24/7", label: "gotowość ekip" },
      { value: "< 2 h", label: "czas reakcji" },
    ],
    route: [
      [10, 100],
      [44, 74],
      [70, 86],
      [104, 48],
      [142, 60],
      [190, 18],
    ],
  },
  {
    slug: "elektryfikacja",
    title: "Elektryfikacja odcinka linii",
    region: "Lubelszczyzna",
    client: "EkoRail Energia",
    years: "2024–2025",
    scope: ["Projekt", "Budowa"],
    summary: "Sieć trakcyjna 3 kV, nowa podstacja trakcyjna i kabiny sekcyjne — odcinek przekazany do eksploatacji bez uwag.",
    metrics: [
      { value: "18 km", label: "sieci trakcyjnej" },
      { value: "1", label: "podstacja" },
      { value: "3 kV", label: "napięcie DC" },
    ],
    route: [
      [12, 24],
      [64, 30],
      [104, 58],
      [150, 64],
      [188, 90],
    ],
  },
  {
    slug: "przejazdy-i-rozjazdy",
    title: "Przebudowa przejazdów i rozjazdów",
    region: "Podlasie",
    client: "Kolej Wschodnia Cargo",
    years: "2023",
    scope: ["Budowa", "Serwis"],
    summary: "Jedenaście przejazdów kolejowo-drogowych i 23 rozjazdy wymienione w ciągu dziewięciu tygodni.",
    metrics: [
      { value: "11", label: "przejazdów" },
      { value: "23", label: "rozjazdy" },
      { value: "9 tyg.", label: "realizacji" },
    ],
    route: [
      [14, 70],
      [54, 92],
      [96, 82],
      [132, 44],
      [188, 40],
    ],
  },
];
