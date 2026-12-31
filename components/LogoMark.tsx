// Vértices do hexágono da marca, com centro em (0,0) e raio 80.
export const VERTICES = [
  [0, -80],
  [69, -40],
  [69, 40],
  [0, 80],
  [-69, 40],
  [-69, -40],
] as const;

const points = (scale: number) =>
  VERTICES.map(([x, y]) => `${x * scale},${y * scale}`).join(" ");

/** Só as formas, para compor dentro de outro <svg>. */
export function MarkShapes({ signals = false }: { signals?: boolean }) {
  return (
    <>
      <polygon className="mark-outer" points={points(1)} pathLength={1} />
      <polygon className="mark-inner" points={points(0.66)} />
      {VERTICES.map(([x, y]) => (
        <line key={`${x},${y}`} className="mark-spoke" x2={x} y2={y} />
      ))}
      {signals &&
        VERTICES.map(([x, y], i) => (
          <circle
            key={`s${x},${y}`}
            className="mark-signal"
            r={1.7}
            style={
              {
                "--x": `${x}px`,
                "--y": `${y}px`,
                animationDelay: `${[0, 2.6, 1.1, 3.9, 1.9, 3.2][i]}s`,
              } as React.CSSProperties
            }
          />
        ))}
      <circle className="mark-hub" r={14} />
      <circle className="mark-core" r={7} />
    </>
  );
}

export default function LogoMark({
  className = "",
  signals = false,
}: {
  className?: string;
  signals?: boolean;
}) {
  return (
    <svg
      viewBox="-84 -84 168 168"
      className={`mark ${className}`}
      aria-hidden="true"
    >
      <MarkShapes signals={signals} />
    </svg>
  );
}
