import { MarkShapes, VERTICES } from "./LogoMark";

const sistemas = ["Loja", "CRM", "WhatsApp", "ERP", "Planilhas", "Agenda"];

export default function AutomationDiagram() {
  return (
    <svg
      viewBox="-192 -138 384 276"
      className="mark diagram"
      role="img"
      aria-label="Loja, CRM, WhatsApp, ERP, planilhas e agenda ligados em um só ponto"
    >
      <MarkShapes signals />
      {VERTICES.map(([x, y], i) => (
        <g key={sistemas[i]}>
          <line className="mark-spoke" x1={x} y1={y} x2={x * 1.3} y2={y * 1.3} />
          <circle className="diagram-node" cx={x * 1.3} cy={y * 1.3} r={4} />
          <text
            x={x * 1.3 + Math.sign(x) * 12}
            y={y * 1.3 + (x === 0 ? Math.sign(y) * 20 : 0)}
            textAnchor={x === 0 ? "middle" : x > 0 ? "start" : "end"}
            dominantBaseline="middle"
          >
            {sistemas[i]}
          </text>
        </g>
      ))}
    </svg>
  );
}
