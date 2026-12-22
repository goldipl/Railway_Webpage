export const siteName = "GoldenRails";
export const siteTagline = "Projektujemy · Budujemy · Utrzymujemy";
export const siteDescription =
  "Kompleksowe usługi dla infrastruktury kolejowej — od pierwszej koncepcji, przez budowę i sterowanie ruchem, po codzienne utrzymanie sieci.";

export const navLinks = [
  { href: "/oferta", label: "Oferta" },
  { href: "/referencje", label: "Referencje" },
  { href: "/realizacje", label: "Realizacje" },
  { href: "/wspolpraca", label: "Współpraca" },
  { href: "/kariera", label: "Kariera" },
  { href: "/kontakt", label: "Kontakt" },
] as const;

export const stats = [
  { value: 100, suffix: "+", label: "klientów" },
  { value: 100000, suffix: "", label: "użytkowników" },
  { value: 240, suffix: "", label: "inwestycji" },
] as const;

export const routeStops = ["Projekt", "Budowa", "Sterowanie", "Serwis"] as const;

export const offer = [
  {
    slug: "projektowanie",
    title: "Projektowanie linii",
    text: "Koncepcje tras, analizy przepustowości i dokumentacja techniczna — od studium wykonalności po projekt wykonawczy.",
  },
  {
    slug: "budowa",
    title: "Budowa i modernizacja",
    text: "Kompleksowe roboty torowe, przebudowa stacji i węzłów oraz modernizacja infrastruktury pod wyższe prędkości.",
  },
  {
    slug: "sterowanie",
    title: "Sterowanie ruchem",
    text: "Wdrażanie systemów srk i ETCS, integracja z istniejącą siecią oraz testy bezpieczeństwa.",
  },
  {
    slug: "serwis",
    title: "Utrzymanie i serwis",
    text: "Diagnostyka toru, przeglądy okresowe i szybkie reagowanie na awarie — 24 godziny na dobę.",
  },
] as const;

export const contact = {
  address: "ul. Chmielna 22, Warszawa",
  mapQuery: "Chmielna 22, Warszawa",
  hours: "Pon.–pt. 8:00–16:00",
};
