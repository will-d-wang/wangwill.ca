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
  slate: "#64748b",
  slateLight: "#f1f5f9",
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
      <rect x={x} y={y} width={width} height="68" rx="16" fill={fill} stroke={accent} strokeWidth="1.25" />
      <text x={x + width / 2} y={y + 40} fill={colors.ink} fontSize="13.5" fontWeight="700" textAnchor="middle">
        {title}
      </text>
    </g>
  );
}

export function AgentArchBlackboard() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-slate-700 dark:text-slate-300">Blackboard architecture</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">Specialized agents read and update a shared workspace; an integrator produces the result.</p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="agent-arch-blackboard-title agent-arch-blackboard-description"
          className="mx-auto block h-auto min-w-[700px] max-w-full"
          role="img"
          viewBox="0 0 900 540"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="agent-arch-blackboard-title">Blackboard architecture with planner, researcher, and analyst sharing a blackboard</title>
          <desc id="agent-arch-blackboard-description">
            A planner, a researcher, and an analyst each read from and write to a shared blackboard. The blackboard feeds an integrator, which produces the final result.
          </desc>
          <defs>
            <marker id="blackboard-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.slate} />
            </marker>
            <marker id="blackboard-arrow-teal" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.teal} />
            </marker>
          </defs>

          <Node x={30} y={30} width={190} title="Planner" fill={colors.blueLight} accent={colors.blue} />
          <Node x={680} y={30} width={190} title="Researcher" fill={colors.blueLight} accent={colors.blue} />
          <Node x={30} y={360} width={190} title="Analyst" fill={colors.blueLight} accent={colors.blue} />

          <rect x={330} y={190} width={240} height={100} rx="20" fill={colors.slateLight} stroke={colors.slate} strokeWidth="1.5" />
          <text x={450} y={232} fill={colors.ink} fontSize="14.5" fontWeight="700" textAnchor="middle">Shared blackboard</text>
          <text x={450} y={252} fill={colors.muted} fontSize="11.5" textAnchor="middle">Common workspace, read + write</text>

          <path d="M220 65H330C345 65 345 190 345 215" fill="none" stroke={colors.slate} strokeWidth="2" markerStart="url(#blackboard-arrow)" markerEnd="url(#blackboard-arrow)" />
          <path d="M680 65H570C555 65 555 190 555 215" fill="none" stroke={colors.slate} strokeWidth="2" markerStart="url(#blackboard-arrow)" markerEnd="url(#blackboard-arrow)" />
          <path d="M220 395H345C355 395 355 290 355 265" fill="none" stroke={colors.slate} strokeWidth="2" markerStart="url(#blackboard-arrow)" markerEnd="url(#blackboard-arrow)" />

          <path d="M570 265C570 330 620 330 660 360" fill="none" stroke={colors.teal} strokeWidth="2" markerEnd="url(#blackboard-arrow-teal)" />

          <Node x={660} y={360} width={200} title="Integrator" fill={colors.tealLight} accent={colors.teal} />
          <path d="M760 428V450" stroke={colors.teal} strokeWidth="2" markerEnd="url(#blackboard-arrow-teal)" />
          <Node x={660} y={450} width={200} title="Result" fill={colors.roseLight} accent={colors.rose} />

          <text x="30" y="500" fill={colors.muted} fontSize="12">The workspace needs ownership, conflict handling, and a clear definition of when work is complete.</text>
        </svg>
      </div>
      <figcaption className="sr-only">A planner, researcher, and analyst all read and write a shared blackboard; the blackboard feeds an integrator, which produces the final result.</figcaption>
    </figure>
  );
}
