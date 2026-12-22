// Przykładowe listy referencyjne — firmy i osoby są fikcyjne (treść demonstracyjna).

export type ReferenceMark = "circle" | "square" | "diamond" | "pill";

export type Reference = {
  id: string;
  company: string;
  initials: string;
  industry: string;
  city: string;
  date: string;
  project: string;
  color: string;
  mark: ReferenceMark;
  paragraphs: readonly string[];
  signatory: string;
  role: string;
};

export const references: readonly Reference[] = [
  {
    id: "nkr",
    company: "Nadodrzańska Kolej Regionalna",
    initials: "NKR",
    industry: "Przewozy pasażerskie",
    city: "Wrocław",
    date: "14.11.2024",
    project: "Modernizacja 32 km linii regionalnej",
    color: "#1f5fbf",
    mark: "circle",
    paragraphs: [
      "Nadodrzańska Kolej Regionalna potwierdza, że firma GoldenRails w latach 2023–2024 zrealizowała dla nas kompleksową modernizację 32-kilometrowego odcinka linii regionalnej — od projektu wykonawczego, przez wymianę nawierzchni i przebudowę sześciu przystanków, po uruchomienie nowych urządzeń sterowania ruchem.",
      "Prace prowadzone były przy utrzymaniu ruchu pociągów, a wszystkie zamknięcia torowe zakończyły się zgodnie z harmonogramem. Z pełnym przekonaniem polecamy GoldenRails jako rzetelnego i odpowiedzialnego partnera.",
    ],
    signatory: "Maria Zielińska",
    role: "Dyrektor ds. Inwestycji",
  },
  {
    id: "pz",
    company: "Port Logistyczny Zatoka",
    initials: "PZ",
    industry: "Logistyka portowa",
    city: "Gdynia",
    date: "03.06.2024",
    project: "Budowa bocznicy portowej i torów postojowych",
    color: "#0e7c86",
    mark: "square",
    paragraphs: [
      "Port Logistyczny Zatoka rekomenduje firmę GoldenRails, która zaprojektowała i wybudowała dla nas 8,5 km torów bocznicowych wraz z czternastoma rozjazdami, umożliwiając obsługę pociągów o długości 750 metrów bezpośrednio przy nabrzeżu.",
      "Doceniamy elastyczność zespołu, który dostosował harmonogram robót do pracy terminalu, oraz przejrzyste raportowanie postępów. Inwestycja została oddana przed terminem i bez ograniczeń dla bieżących przeładunków.",
    ],
    signatory: "Tomasz Kowalczyk",
    role: "Prezes Zarządu",
  },
  {
    id: "tl",
    company: "Torlink Logistics",
    initials: "TL",
    industry: "Terminale intermodalne",
    city: "Poznań",
    date: "21.09.2023",
    project: "Przebudowa terminala przeładunkowego",
    color: "#d4531f",
    mark: "diamond",
    paragraphs: [
      "Torlink Logistics z przyjemnością wystawia referencje firmie GoldenRails, generalnemu wykonawcy przebudowy naszego terminala przeładunkowego. Zakres obejmował sześć torów ładunkowych, układ rozjazdów wjazdowych oraz odwodnienie i oświetlenie placu.",
      "Współpraca przebiegała sprawnie na każdym etapie — od uzgodnień projektowych po odbiory końcowe. Szczególnie cenimy dbałość o bezpieczeństwo na czynnym terminalu i szybkie reagowanie na nasze potrzeby.",
    ],
    signatory: "Agnieszka Lis",
    role: "Dyrektor Operacyjna",
  },
  {
    id: "mwt",
    company: "Mazowiecki Węzeł Towarowy",
    initials: "MWT",
    industry: "Stacja rozrządowa",
    city: "Sochaczew",
    date: "18.08.2025",
    project: "Wdrożenie komputerowych urządzeń srk",
    color: "#5b3fa8",
    mark: "pill",
    paragraphs: [
      "Mazowiecki Węzeł Towarowy potwierdza należyte wykonanie przez firmę GoldenRails wdrożenia komputerowych urządzeń sterowania ruchem kolejowym na naszej stacji rozrządowej, obejmującego 86 zwrotnic, nową nastawnię oraz integrację z lokalnym centrum sterowania.",
      "Przełączenie na nowy system odbyło się w ciągu jednego weekendu, bez zakłóceń w pracy stacji. Zespół GoldenRails wykazał się wysokimi kompetencjami technicznymi i bardzo dobrą organizacją prac.",
    ],
    signatory: "Piotr Nowicki",
    role: "Główny Inżynier",
  },
  {
    id: "kp",
    company: "Kolej Podgórska",
    initials: "KP",
    industry: "Infrastruktura kolejowa",
    city: "Nowy Sącz",
    date: "30.01.2025",
    project: "Utrzymanie 120 km linii górskiej",
    color: "#2c7a4b",
    mark: "circle",
    paragraphs: [
      "Kolej Podgórska rekomenduje firmę GoldenRails, która od 2022 roku odpowiada za utrzymanie 120 km naszej linii w trudnym, górskim terenie — w tym za diagnostykę toru, przeglądy obiektów inżynieryjnych oraz zimowe utrzymanie rozjazdów.",
      "Dzięki całodobowej gotowości ekip czas reakcji na awarie nie przekracza dwóch godzin, a liczba ograniczeń prędkości na linii spadła o ponad połowę. Jesteśmy bardzo zadowoleni ze współpracy i planujemy jej kontynuację.",
    ],
    signatory: "Katarzyna Dudek",
    role: "Kierownik Utrzymania Infrastruktury",
  },
  {
    id: "atr",
    company: "Aglomeracja Tram & Rail",
    initials: "ATR",
    industry: "Transport miejski",
    city: "Łódź",
    date: "07.05.2023",
    project: "Projekt łącznicy tramwajowo-kolejowej",
    color: "#b8235a",
    mark: "square",
    paragraphs: [
      "Aglomeracja Tram & Rail potwierdza, że firma GoldenRails przygotowała dla nas koncepcję i projekt budowlany łącznicy tramwajowo-kolejowej, wraz z analizą ruchową, oceną wariantów przebiegu i uzgodnieniami z zarządcami sąsiedniej infrastruktury.",
      "Dokumentacja została przekazana w terminie i bez uwag na etapie weryfikacji. Polecamy GoldenRails jako projektanta, który łączy solidną wiedzę inżynierską z dobrym zrozumieniem potrzeb pasażerów.",
    ],
    signatory: "Michał Wróbel",
    role: "Dyrektor ds. Rozwoju",
  },
  {
    id: "pcp",
    company: "Pomorskie Centrum Przeładunkowe",
    initials: "PCP",
    industry: "Przeładunki i składowanie",
    city: "Tczew",
    date: "12.12.2025",
    project: "Rozbudowa układu torowego centrum",
    color: "#1d3c78",
    mark: "diamond",
    paragraphs: [
      "Pomorskie Centrum Przeładunkowe wystawia firmie GoldenRails referencje z tytułu rozbudowy układu torowego naszego centrum o cztery tory przeładunkowe i tor objazdowy, wraz z przebudową sieci odwodnienia i dróg technologicznych.",
      "Roboty prowadzono etapami, tak aby centrum mogło przez cały czas obsługiwać klientów. Wysoko oceniamy jakość wykonania, kulturę pracy na budowie oraz kompletność dokumentacji powykonawczej.",
    ],
    signatory: "Ewa Mazur",
    role: "Członek Zarządu",
  },
  {
    id: "ee",
    company: "EkoRail Energia",
    initials: "EE",
    industry: "Zasilanie trakcyjne",
    city: "Lublin",
    date: "19.01.2026",
    project: "Elektryfikacja 18 km odcinka linii",
    color: "#5f8f1f",
    mark: "pill",
    paragraphs: [
      "EkoRail Energia potwierdza, że firma GoldenRails zrealizowała elektryfikację 18-kilometrowego odcinka linii wraz z budową podstacji trakcyjnej i kabin sekcyjnych. Odcinek został przekazany do eksploatacji zgodnie z umową i bez uwag odbiorowych.",
      "Doceniamy sprawną koordynację branż, bieżące raportowanie postępów oraz dbałość o środowisko w trakcie budowy. Z przekonaniem polecamy GoldenRails jako wykonawcę inwestycji w zakresie zasilania trakcyjnego.",
    ],
    signatory: "Rafał Jabłoński",
    role: "Dyrektor Techniczny",
  },
  {
    id: "kwc",
    company: "Kolej Wschodnia Cargo",
    initials: "KWC",
    industry: "Przewozy towarowe",
    city: "Białystok",
    date: "02.10.2023",
    project: "Przebudowa przejazdów i rozjazdów",
    color: "#4a5866",
    mark: "circle",
    paragraphs: [
      "Kolej Wschodnia Cargo rekomenduje firmę GoldenRails, która w ciągu dziewięciu tygodni przebudowała dla nas jedenaście przejazdów kolejowo-drogowych oraz wymieniła 23 rozjazdy na naszej sieci bocznic.",
      "Prace wykonano z najwyższą starannością i przy zachowaniu pełnych zasad bezpieczeństwa. Zespół GoldenRails był zawsze dostępny, a wszelkie kwestie rozwiązywał szybko i rzeczowo.",
    ],
    signatory: "Joanna Pawlak",
    role: "Kierownik Działu Infrastruktury",
  },
];
