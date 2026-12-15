export const cs = {
  ink: "#172b3a",
  muted: "#526777",
  line: "#a8bac2",
  teal: "#0f766e",
  tealLight: "#e7f5f2",
  blue: "#315c8c",
  blueLight: "#edf3fb",
  amber: "#a85d12",
  amberLight: "#fff4e5",
  rose: "#be2d3f",
  roseLight: "#fbeaec",
  slate: "#64748b",
  slateLight: "#f1f5f9",
  violet: "#5b3fa0",
  violetLight: "#f1edfb",
};

export function CsNode({
  x,
  y,
  width,
  height = 56,
  lines,
  fill,
  accent,
  fontSize = 12,
}: {
  x: number;
  y: number;
  width: number;
  height?: number;
  lines: string[];
  fill: string;
  accent: string;
  fontSize?: number;
}) {
  const startY = y + height / 2 - ((lines.length - 1) * (fontSize + 3)) / 2 + fontSize / 3;
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} rx="12" fill={fill} stroke={accent} strokeWidth="1.25" />
      {lines.map((line, i) => (
        <text
          key={line + i}
          x={x + width / 2}
          y={startY + i * (fontSize + 3)}
          fill={cs.ink}
          fontSize={fontSize}
          fontWeight="600"
          textAnchor="middle"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

export function CsPanel({
  x,
  y,
  width,
  height,
  label,
  fill,
  stroke,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  fill: string;
  stroke: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} rx="16" fill={fill} stroke={stroke} strokeWidth="1.25" />
      <text x={x + 16} y={y + 22} fill={stroke} fontSize="16" fontWeight="700" letterSpacing="0.5">
        {label}
      </text>
    </g>
  );
}

export function CsArrowDefs({ idPrefix, colors }: { idPrefix: string; colors: string[] }) {
  return (
    <defs>
      {colors.map((c) => (
        <marker
          key={c}
          id={`${idPrefix}-${c.replace("#", "")}`}
          markerWidth="9"
          markerHeight="9"
          refX="7"
          refY="4.5"
          orient="auto"
        >
          <path d="M0 0 9 4.5 0 9Z" fill={c} />
        </marker>
      ))}
    </defs>
  );
}
