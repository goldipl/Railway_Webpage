import styles from "./RouteMap.module.scss";

type Point = readonly [number, number];

const round = (n: number) => Math.round(n * 10) / 10;

// Gładka linia przez wszystkie przystanki (Catmull-Rom zamieniony na krzywe Béziera)
function toPath(points: readonly Point[]) {
  return points.reduce((d, [x, y], i) => {
    if (i === 0) return `M${x} ${y}`;
    const p0 = points[i - 2] ?? points[i - 1];
    const p1 = points[i - 1];
    const p3 = points[i + 1] ?? points[i];
    const c1 = [p1[0] + (x - p0[0]) / 6, p1[1] + (y - p0[1]) / 6].map(round);
    const c2 = [x - (p3[0] - p1[0]) / 6, y - (p3[1] - p1[1]) / 6].map(round);
    return `${d} C${c1.join(" ")} ${c2.join(" ")} ${x} ${y}`;
  }, "");
}

// Schematyczna mapa trasy w układzie 200 × 120
export default function RouteMap({ points }: { points: readonly Point[] }) {
  const d = toPath(points);
  const last = points.length - 1;

  return (
    <div className={styles.frame}>
      <svg viewBox="0 0 200 120" className={styles.map} aria-hidden="true">
        <path d={d} className={styles.glow} />
        <path d={d} className={styles.sleepers} />
        <path d={d} className={styles.line} pathLength={1} />
        {points.map(([x, y], i) => {
          const terminal = i === 0 || i === last;
          return (
            <circle
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              r={terminal ? 5 : 3.4}
              className={terminal ? styles.terminal : styles.stop}
            />
          );
        })}
      </svg>
    </div>
  );
}
