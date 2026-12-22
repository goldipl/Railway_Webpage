import type { IconName } from "@/components/Icon";

export const audiences: readonly { icon: IconName; title: string; text: string }[] = [
  {
    icon: "track",
    title: "Zarządcy infrastruktury",
    text: "Modernizacje linii, przebudowy stacji i programy utrzymaniowe realizowane w reżimie zamknięć torowych.",
  },
  {
    icon: "city",
    title: "Samorządy i spółki regionalne",
    text: "Koleje aglomeracyjne, nowe przystanki i łącznice — od studium wykonalności po pozwolenie na użytkowanie.",
  },
  {
    icon: "train",
    title: "Przewoźnicy i operatorzy",
    text: "Bocznice, tory postojowe i zaplecza techniczne dopasowane do taboru i rozkładu jazdy.",
  },
  {
    icon: "anchor",
    title: "Porty i centra logistyczne",
    text: "Układy torowe terminali i bocznic portowych budowane bez przerw w przeładunkach.",
  },
];

export const cooperationModels = [
  {
    title: "Generalne wykonawstwo",
    text: "Bierzemy odpowiedzialność za całą inwestycję i koordynujemy wszystkie branże.",
    points: ["Jeden punkt kontaktu", "Harmonogram i budżet pod kontrolą", "Pełna dokumentacja powykonawcza"],
  },
  {
    title: "Projektuj i buduj",
    text: "Projekt i realizacja w jednych rękach — krócej i bez ryzyk na styku etapów.",
    points: ["Optymalizacja kosztów już w projekcie", "Szybsze uzyskanie decyzji", "Gwarancja na całość rozwiązania"],
  },
  {
    title: "Utrzymanie w modelu SLA",
    text: "Stała opieka nad siecią z gwarantowanym czasem reakcji i raportowaniem stanu infrastruktury.",
    points: ["Gotowość ekip 24/7", "Diagnostyka i przeglądy okresowe", "Miesięczne raporty stanu toru"],
  },
  {
    title: "Konsorcja i podwykonawstwo",
    text: "Wspieramy generalnych wykonawców w zakresach torowych, srk i sieci trakcyjnej.",
    points: ["Własny sprzęt i brygady", "Doświadczenie w dużych kontraktach", "Elastyczne zasady współpracy"],
  },
] as const;

export const cooperationSteps = [
  { title: "Rozmowa", text: "Poznajemy potrzeby, uwarunkowania i budżet inwestycji." },
  { title: "Koncepcja i wycena", text: "Proponujemy rozwiązanie, harmonogram i przejrzysty kosztorys." },
  { title: "Umowa", text: "Ustalamy zakres, kamienie milowe i zasady raportowania." },
  { title: "Realizacja", text: "Prowadzimy prace i co tydzień raportujemy postęp." },
  { title: "Odbiór i serwis", text: "Przekazujemy dokumentację i zostajemy przy utrzymaniu sieci." },
] as const;
