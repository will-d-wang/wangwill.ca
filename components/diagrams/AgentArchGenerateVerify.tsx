const colors = {
  ink: "#172b3a",
  muted: "#526777",
  line: "#a8bac2",
  teal: "#0f766e",
  tealLight: "#e7f5f2",
  blue: "#315c8c",
  blueLight: "#edf3fb",
  amber: "#a85d12",
  amberLight: "#fff4e5",
  rose: "#a43e51",
  roseLight: "#fff0f1",
};

function Node({
  x,
  y,
  width,
  title,
  fill,
  accent,
}: {
  x: number;
  y: number;
  width: number;
  title: string;
  fill: string;
  accent: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={width} height="70" rx="16" fill={fill} stroke={accent} strokeWidth="1.25" />
      <text x={x + width / 2} y={y + 42} fill={colors.ink} fontSize="13.5" fontWeight="700" textAnchor="middle">
        {title}
      </text>
    </g>
  );
}

function Decision({ x, y, width, lines }: { x: number; y: number; width: number; lines: string[] }) {
  return (
    <g>
      <rect x={x} y={y} width={width} height="70" rx="16" fill={colors.amberLight} stroke={colors.amber} strokeWidth="1.5" strokeDasharray="5 5" />
      {lines.map((line, i) => (
        <text key={line} x={x + width / 2} y={y + 30 + i * 17} fill={colors.ink} fontSize="12.5" fontWeight="700" textAnchor="middle">
          {line}
        </text>
      ))}
    </g>
  );
}

export function AgentArchGenerateVerify() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">Generate-then-verify</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">An independent checker validates a candidate with tests, schemas, or evidence, rather than trusting self-assertion.</p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="agent-arch-generate-verify-title agent-arch-generate-verify-description"
          className="mx-auto block h-auto min-w-[760px] max-w-full"
          role="img"
          viewBox="0 0 900 400"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="agent-arch-generate-verify-title">Generate-then-verify loop</title>
          <desc id="agent-arch-generate-verify-description">
            A generator produces a candidate, which an independent verifier checks. A decision asks whether it passes checks: if yes, it is accepted; if no, failure details are produced and fed back to the generator to try again.
          </desc>
          <defs>
            <marker id="gv-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="gv-arrow-teal" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.teal} />
            </marker>
            <marker id="gv-arrow-rose" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.rose} />
            </marker>
          </defs>

          <Node x={30} y={40} width={150} title="Generator" fill={colors.blueLight} accent={colors.blue} />
          <path d="M180 75H208" stroke={colors.line} strokeWidth="2" markerEnd="url(#gv-arrow)" />

          <Node x={210} y={40} width={150} title="Candidate" fill={colors.blueLight} accent={colors.blue} />
          <path d="M360 75H388" stroke={colors.line} strokeWidth="2" markerEnd="url(#gv-arrow)" />

          <Node x={390} y={40} width={200} title="Independent verifier" fill={colors.tealLight} accent={colors.teal} />
          <path d="M490 110V148" stroke={colors.line} strokeWidth="2" markerEnd="url(#gv-arrow)" />

          <Decision x={390} y={150} width={200} lines={["Passes", "checks?"]} />

          <path d="M590 185H648" stroke={colors.teal} strokeWidth="2" markerEnd="url(#gv-arrow-teal)" />
          <text x="598" y="170" fill={colors.teal} fontSize="12" fontWeight="700">Yes</text>
          <Node x={650} y={150} width={180} title="Accept" fill={colors.tealLight} accent={colors.teal} />

          <path d="M490 220V260" stroke={colors.rose} strokeWidth="2" markerEnd="url(#gv-arrow-rose)" />
          <text x="500" y="245" fill={colors.rose} fontSize="12" fontWeight="700">No</text>
          <Node x={390} y={262} width={200} title="Failure details" fill={colors.roseLight} accent={colors.rose} />

          <path d="M390 297H120C90 297 90 115 90 112" fill="none" stroke={colors.rose} strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#gv-arrow-rose)" />

          <text x="30" y="370" fill={colors.muted} fontSize="12">The checker returns actionable failures; bound repair attempts rather than accept repeated self-assertion.</text>
        </svg>
      </div>
      <figcaption className="sr-only">A generator's candidate is checked by an independent verifier; passing candidates are accepted, while failures are detailed and sent back to the generator to try again.</figcaption>
    </figure>
  );
}
