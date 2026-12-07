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
      <text x={x + width / 2} y={y + 42} fill={colors.ink} fontSize="13" fontWeight="700" textAnchor="middle">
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

export function AgentArchPolicyGate() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-rose-700 dark:text-rose-300">Constrained, policy-driven agent</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">A policy layer allows, denies, or routes proposed actions to a human before any tool runs.</p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="agent-arch-policy-title agent-arch-policy-description"
          className="mx-auto block h-auto min-w-[760px] max-w-full"
          role="img"
          viewBox="0 0 1060 460"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="agent-arch-policy-title">Policy-gated action approval flow</title>
          <desc id="agent-arch-policy-description">
            The model proposes an action, which goes to policy enforcement. A decision allows, denies, or requires approval. Allow runs a scoped tool; deny explains or stops; approval required sends it to human review, which can approve, running the scoped tool, or reject, explaining or stopping. Both the scoped tool and the explain-or-stop paths record the result.
          </desc>
          <defs>
            <marker id="policy-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="policy-arrow-teal" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.teal} />
            </marker>
            <marker id="policy-arrow-rose" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.rose} />
            </marker>
            <marker id="policy-arrow-amber" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.amber} />
            </marker>
          </defs>

          <Node x={30} y={40} width={200} title="Model proposes action" fill={colors.blueLight} accent={colors.blue} />
          <path d="M230 75H258" stroke={colors.line} strokeWidth="2" markerEnd="url(#policy-arrow)" />

          <Node x={260} y={40} width={190} title="Policy enforcement" fill={colors.amberLight} accent={colors.amber} />
          <path d="M450 75H478" stroke={colors.line} strokeWidth="2" markerEnd="url(#policy-arrow)" />

          <Decision x={480} y={40} width={150} lines={["Decision"]} />

          <path d="M630 60H790" fill="none" stroke={colors.teal} strokeWidth="2" markerEnd="url(#policy-arrow-teal)" />
          <text x="650" y="48" fill={colors.teal} fontSize="11.5" fontWeight="700">Allow</text>

          <path d="M555 110V175" fill="none" stroke={colors.rose} strokeWidth="2" markerEnd="url(#policy-arrow-rose)" />
          <text x="400" y="165" fill={colors.rose} fontSize="11.5" fontWeight="700">Deny</text>

          <path d="M630 90H790C800 90 800 150 790 175" fill="none" stroke={colors.amber} strokeWidth="2" markerEnd="url(#policy-arrow-amber)" />
          <text x="760" y="140" fill={colors.amber} fontSize="11.5" fontWeight="700">Approval required</text>

          <Node x={790} y={40} width={190} title="Scoped tool" fill={colors.tealLight} accent={colors.teal} />
          <Node x={420} y={178} width={190} title="Explain or stop" fill={colors.roseLight} accent={colors.rose} />
          <Node x={670} y={178} width={190} title="Human review" fill={colors.amberLight} accent={colors.amber} />

          <path d="M790 203H640" fill="none" stroke={colors.teal} strokeWidth="2" markerEnd="url(#policy-arrow-teal)" />
          <text x="680" y="195" fill={colors.teal} fontSize="11.5" fontWeight="700">Approve</text>

          <path d="M670 248H620C600 248 590 230 583 213" fill="none" stroke={colors.rose} strokeWidth="2" markerEnd="url(#policy-arrow-rose)" />
          <text x="615" y="235" fill={colors.rose} fontSize="11.5" fontWeight="700">Reject</text>

          <path d="M885 110V330" fill="none" stroke={colors.line} strokeWidth="2" markerEnd="url(#policy-arrow)" />
          <path d="M515 248V330" fill="none" stroke={colors.line} strokeWidth="2" markerEnd="url(#policy-arrow)" />
          <path d="M885 330H650" fill="none" stroke={colors.line} strokeWidth="2" />
          <path d="M515 330H650" fill="none" stroke={colors.line} strokeWidth="2" />

          <Node x={520} y={330} width={200} title="Record result" fill={colors.blueLight} accent={colors.blue} />

          <text x="30" y="430" fill={colors.muted} fontSize="12">Keep enforcement outside the model's free-form instructions; use least-privilege tools and record all decisions.</text>
        </svg>
      </div>
      <figcaption className="sr-only">A proposed action passes through policy enforcement, which allows, denies, or routes it to human review; approved and allowed actions run a scoped tool, denied and rejected actions are explained or stopped, and every path records its result.</figcaption>
    </figure>
  );
}
