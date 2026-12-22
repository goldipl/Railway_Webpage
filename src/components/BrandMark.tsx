import { useId } from "react";

// Znak GoldenRails: złoty kafelek ze schematem rozjazdu — tor główny
// i odgałęzienie, które dalej biegnie równolegle (połączenia, rozwój sieci).
// Linie kończą się na prostych bokach kafelka, więc nie trzeba ich przycinać.
// Wersja z grubszymi liniami do małych rozmiarów: src/app/icon.svg i favicon.ico.
export default function BrandMark({ size = 40, className }: { size?: number; className?: string }) {
  const gradient = `${useId()}-gold`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd56b" />
          <stop offset=".45" stopColor="#ffbe2e" />
          <stop offset="1" stopColor="#d99a06" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="12" fill={`url(#${gradient})`} />
      <g fill="none" stroke="#050505" strokeWidth="5">
        <path d="M2 31.5h44" />
        <path d="M8 31.5c11 0 13-14 24-14h14" />
      </g>
    </svg>
  );
}
