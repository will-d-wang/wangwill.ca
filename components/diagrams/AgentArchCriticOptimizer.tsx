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

export function AgentArchCriticOptimizer() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-300">Critic–optimizer loop</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">A critic checks a draft against a rubric; the generator revises until it passes or the retry budget runs out.</p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="agent-arch-critic-title agent-arch-critic-description"
          className="mx-auto block h-auto min-w-[760px] max-w-full"
          role="img"
          viewBox="0 0 1040 400"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="agent-arch-critic-title">Critic-optimizer loop</title>
          <desc id="agent-arch-critic-description">
            A generator produces a draft, which a critic checks against a rubric. A decision asks whether the draft meets criteria: if not and retry budget remains, it loops back to the generator; if it meets criteria, it becomes accepted output; if budget is exhausted, the system escalates or returns a partial result.
          </desc>
          <defs>
            <marker id="critic-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="critic-arrow-amber" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.amber} />
            </marker>
            <marker id="critic-arrow-teal" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.teal} />
            </marker>
            <marker id="critic-arrow-rose" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.rose} />
            </marker>
          </defs>

          <Node x={30} y={40} width={150} title="Generator" fill={colors.blueLight} accent={colors.blue} />
          <path d="M180 75H208" stroke={colors.line} strokeWidth="2" markerEnd="url(#critic-arrow)" />

          <Node x={210} y={40} width={150} title="Draft" fill={colors.blueLight} accent={colors.blue} />
          <path d="M360 75H388" stroke={colors.line} strokeWidth="2" markerEnd="url(#critic-arrow)" />

          <Node x={390} y={40} width={190} title="Critic checks rubric" fill={colors.tealLight} accent={colors.teal} />
          <path d="M485 110V148" stroke={colors.line} strokeWidth="2" markerEnd="url(#critic-arrow)" />

          <Decision x={390} y={150} width={190} lines={["Meets", "criteria?"]} />

          <path d="M390 175H105C105 175 105 115 105 112" fill="none" stroke={colors.amber} strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#critic-arrow-amber)" />
          <text x="110" y="135" fill={colors.amber} fontSize="11.5" fontWeight="700">No, retry budget remains</text>

          <path d="M580 185H638" stroke={colors.teal} strokeWidth="2" markerEnd="url(#critic-arrow-teal)" />
          <text x="590" y="170" fill={colors.teal} fontSize="12" fontWeight="700">Yes</text>
          <Node x={640} y={150} width={200} title="Accepted output" fill={colors.tealLight} accent={colors.teal} />

          <path d="M485 220V290" stroke={colors.rose} strokeWidth="2" markerEnd="url(#critic-arrow-rose)" />
          <text x="495" y="260" fill={colors.rose} fontSize="11.5" fontWeight="700">No, budget exhausted</text>
          <Node x={390} y={290} width={240} title="Escalate or return partial" fill={colors.roseLight} accent={colors.rose} />

          <text x="30" y="370" fill={colors.muted} fontSize="12">A separate critic can offer a different perspective, but its judgment still needs a measurable rubric.</text>
        </svg>
      </div>
      <figcaption className="sr-only">A generator's draft is checked by a critic against a rubric; depending on the decision, it loops back for another attempt, becomes accepted output, or escalates once the retry budget is exhausted.</figcaption>
    </figure>
  );
}
