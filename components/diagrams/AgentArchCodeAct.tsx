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
  detail,
  fill,
  accent,
}: {
  x: number;
  y: number;
  width: number;
  title: string;
  detail?: string;
  fill: string;
  accent: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={width} height="74" rx="16" fill={fill} stroke={accent} strokeWidth="1.25" />
      <text x={x + width / 2} y={detail ? y + 32 : y + 42} fill={colors.ink} fontSize="13.5" fontWeight="700" textAnchor="middle">
        {title}
      </text>
      {detail && (
        <text x={x + width / 2} y={y + 52} fill={colors.muted} fontSize="11.5" textAnchor="middle">
          {detail}
        </text>
      )}
    </g>
  );
}

export function AgentArchCodeAct() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">Code-act agent</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">The model writes code, runs it in a sandbox, and uses the result to decide what to do next.</p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="agent-arch-code-act-title agent-arch-code-act-description"
          className="mx-auto block h-auto min-w-[760px] max-w-full"
          role="img"
          viewBox="0 0 1040 300"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="agent-arch-code-act-title">Code-act agent loop</title>
          <desc id="agent-arch-code-act-description">
            A task goes to the model, which writes code. The code runs in a sandboxed runtime, producing an output or error. That output feeds back to the model to decide the next step, forming a loop, and can also become a validated result.
          </desc>
          <defs>
            <marker id="code-act-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="code-act-arrow-teal" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.teal} />
            </marker>
          </defs>

          <Node x={30} y={90} width={150} title="Task" fill={colors.blueLight} accent={colors.blue} />
          <path d="M180 127H208" stroke={colors.line} strokeWidth="2" markerEnd="url(#code-act-arrow)" />

          <Node x={210} y={90} width={170} title="Model writes code" fill={colors.tealLight} accent={colors.teal} />
          <path d="M380 127H408" stroke={colors.line} strokeWidth="2" markerEnd="url(#code-act-arrow)" />

          <Node x={410} y={90} width={170} title="Sandboxed runtime" detail="Resource-limited execution" fill={colors.amberLight} accent={colors.amber} />
          <path d="M580 127H628" stroke={colors.line} strokeWidth="2" markerEnd="url(#code-act-arrow)" />

          <Node x={630} y={90} width={170} title="Output or error" fill={colors.roseLight} accent={colors.rose} />

          <path d="M800 127H828" stroke={colors.line} strokeWidth="2" markerEnd="url(#code-act-arrow)" />
          <Node x={830} y={90} width={180} title="Validated result" fill={colors.blueLight} accent={colors.blue} />

          <path d="M750 90C750 30 320 30 295 88" fill="none" stroke={colors.teal} strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#code-act-arrow-teal)" />
          <text x="420" y="36" fill={colors.teal} fontSize="12" fontWeight="700" textAnchor="middle">loop: decide next step</text>

          <text x="30" y="220" fill={colors.muted} fontSize="12">A constrained runtime, resource limits, and careful file/credential access keep generated code safe to execute.</text>
        </svg>
      </div>
      <figcaption className="sr-only">A task prompts the model to write code; the code runs in a sandboxed runtime; its output or error feeds back to the model to decide the next step, or becomes a validated result.</figcaption>
    </figure>
  );
}
