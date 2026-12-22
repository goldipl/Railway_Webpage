import type { IconName } from "@/components/Icon";

// Przykładowe oferty pracy (treść demonstracyjna).

export const benefits: readonly { icon: IconName; title: string; text: string }[] = [
  {
    icon: "briefcase",
    title: "Stabilne zatrudnienie",
    text: "Umowa o pracę, jasne widełki płacowe i premie za terminową realizację projektów.",
  },
  {
    icon: "graduation",
    title: "Rozwój i uprawnienia",
    text: "Finansujemy szkolenia, uprawnienia budowlane i kolejowe oraz kursy językowe.",
  },
  {
    icon: "shield",
    title: "Bezpieczeństwo",
    text: "Nowoczesny sprzęt, odzież robocza i procedury BHP, które naprawdę działają.",
  },
  {
    icon: "heart",
    title: "Opieka medyczna",
    text: "Prywatny pakiet medyczny dla Ciebie i najbliższych oraz karta sportowa.",
  },
  {
    icon: "map",
    title: "Projekty w całej Polsce",
    text: "Inwestycje od Bałtyku po góry — z w pełni pokrytymi kosztami delegacji.",
  },
  {
    icon: "users",
    title: "Mentoring",
    text: "Na start dostajesz opiekuna, który wprowadzi Cię w projekty i zespół.",
  },
];

export const jobs = [
  {
    id: "inzynier-budowy",
    title: "Inżynier budowy — branża torowa",
    department: "Budowa",
    location: "Warszawa / delegacje",
    type: "Pełny etat",
    duties: [
      "Nadzór nad robotami torowymi i koordynacja podwykonawców",
      "Prowadzenie dokumentacji budowy i rozliczeń",
      "Udział w odbiorach i zamknięciach torowych",
    ],
    requirements: [
      "Wykształcenie wyższe techniczne (budownictwo, transport)",
      "Min. 2 lata doświadczenia przy budowie infrastruktury",
      "Prawo jazdy kat. B",
    ],
  },
  {
    id: "projektant-srk",
    title: "Projektant srk",
    department: "Sterowanie ruchem",
    location: "Warszawa / hybrydowo",
    type: "Pełny etat",
    duties: [
      "Projektowanie urządzeń srk i układów zależnościowych",
      "Przygotowanie dokumentacji do uzgodnień i odbiorów",
      "Wsparcie zespołów budowy przy wdrożeniach",
    ],
    requirements: [
      "Wykształcenie wyższe — automatyka, elektrotechnika lub transport",
      "Doświadczenie w projektowaniu srk (mile widziane ETCS)",
      "Znajomość AutoCAD lub MicroStation",
    ],
  },
  {
    id: "kierownik-robot",
    title: "Kierownik robót torowych",
    department: "Budowa",
    location: "Pomorze",
    type: "Pełny etat",
    duties: [
      "Kierowanie robotami nawierzchniowymi i rozjazdowymi",
      "Planowanie zasobów, sprzętu i zamknięć torowych",
      "Odpowiedzialność za jakość i bezpieczeństwo prac",
    ],
    requirements: [
      "Uprawnienia budowlane w specjalności kolejowej",
      "Min. 5 lat doświadczenia przy robotach torowych",
      "Swoboda w pracy z harmonogramem i budżetem",
    ],
  },
  {
    id: "diagnosta",
    title: "Diagnosta nawierzchni kolejowej",
    department: "Utrzymanie",
    location: "Małopolska",
    type: "Pełny etat",
    duties: [
      "Pomiary geometrii toru i rozjazdów",
      "Przeglądy okresowe i ocena stanu nawierzchni",
      "Raporty i rekomendacje napraw",
    ],
    requirements: [
      "Wykształcenie techniczne o profilu kolejowym",
      "Uprawnienia diagnosty lub gotowość do ich zdobycia",
      "Dokładność i samodzielność w pracy terenowej",
    ],
  },
  {
    id: "monter",
    title: "Monter nawierzchni kolejowej",
    department: "Utrzymanie",
    location: "Cała Polska",
    type: "Pełny etat",
    duties: [
      "Wymiana szyn, podkładów i elementów rozjazdów",
      "Prace utrzymaniowe i usuwanie usterek",
      "Obsługa drobnego sprzętu torowego",
    ],
    requirements: [
      "Doświadczenie przy robotach torowych lub chęć nauki",
      "Gotowość do pracy w systemie zmianowym",
      "Aktualne badania kolejowe lub gotowość do ich wykonania",
    ],
  },
  {
    id: "staz-projektowy",
    title: "Staż — projektowanie linii kolejowych",
    department: "Projektowanie",
    location: "Warszawa",
    type: "Płatny staż, 6 mies.",
    duties: [
      "Wsparcie zespołu przy koncepcjach i analizach tras",
      "Przygotowanie rysunków i zestawień",
      "Udział w wizjach lokalnych na budowach",
    ],
    requirements: [
      "Studia na kierunku budownictwo lub transport",
      "Podstawowa znajomość programów CAD",
      "Ciekawość i chęć nauki od doświadczonych projektantów",
    ],
  },
] as const;

export const recruitmentSteps = [
  { title: "Zgłoszenie", text: "Skontaktuj się z nami i prześlij CV — odpowiadamy na każde zgłoszenie." },
  { title: "Rozmowa", text: "Krótka rozmowa telefoniczna o doświadczeniu i oczekiwaniach." },
  { title: "Spotkanie z zespołem", text: "Poznajesz przyszłego przełożonego i ludzi, z którymi będziesz pracować." },
  { title: "Decyzja", text: "Odpowiedź otrzymujesz w ciągu tygodnia od spotkania." },
] as const;
