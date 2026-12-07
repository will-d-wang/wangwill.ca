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
};

function Step({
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
  detail: string[];
  fill: string;
  accent: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={width} height="92" rx="14" fill={fill} stroke={accent} strokeOpacity=".35" />
      <rect x={x} y={y + 13} width="4" height="66" rx="2" fill={accent} />
      <text x={x + 16} y={y + 32} fill={colors.ink} fontSize="13" fontWeight="700">{title}</text>
      {detail.map((line, i) => (
        <text key={line} x={x + 16} y={y + 50 + i * 15} fill={colors.muted} fontSize="11">{line}</text>
      ))}
    </g>
  );
}

export function DevSecOpsLifecycle() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">Secure delivery as a feedback loop</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">Every stage produces evidence and reduces a known risk, not just a scan result.</p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="devsecops-lifecycle-title devsecops-lifecycle-description"
          className="mx-auto block h-auto min-w-[860px] max-w-full"
          role="img"
          viewBox="0 0 1120 260"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="devsecops-lifecycle-title">Plan, code, build, test, release, deploy, and operate, feeding incidents and learning back into planning</title>
          <desc id="devsecops-lifecycle-description">
            Seven stages run left to right: plan and threat model, code and review, build and dependencies, test and security analysis, artifact and provenance, progressive deployment, and operate and observe. A dashed arrow carries incidents and learning from operation back to the planning stage.
          </desc>
          <defs>
            <marker id="devsecops-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="devsecops-arrow-teal" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.teal} />
            </marker>
          </defs>

          <Step x={20} y={30} width={135} title="Plan and threat model" detail={["Requirements, risk,", "ownership"]} fill={colors.blueLight} accent={colors.blue} />
          <path d="M155 76H168" stroke={colors.line} strokeWidth="2" markerEnd="url(#devsecops-arrow)" />

          <Step x={170} y={30} width={135} title="Code and review" detail={["Secret scanning,", "language analysis"]} fill={colors.tealLight} accent={colors.teal} />
          <path d="M305 76H318" stroke={colors.line} strokeWidth="2" markerEnd="url(#devsecops-arrow)" />

          <Step x={320} y={30} width={135} title="Build and dependencies" detail={["Reproducible,", "provenance tracked"]} fill={colors.blueLight} accent={colors.blue} />
          <path d="M455 76H468" stroke={colors.line} strokeWidth="2" markerEnd="url(#devsecops-arrow)" />

          <Step x={470} y={30} width={135} title="Test and security analysis" detail={["Cheapest effective", "layer, security tests"]} fill={colors.tealLight} accent={colors.teal} />
          <path d="M605 76H618" stroke={colors.line} strokeWidth="2" markerEnd="url(#devsecops-arrow)" />

          <Step x={620} y={30} width={135} title="Artifact and provenance" detail={["Immutable, identifiable", "release"]} fill={colors.blueLight} accent={colors.blue} />
          <path d="M755 76H768" stroke={colors.line} strokeWidth="2" markerEnd="url(#devsecops-arrow)" />

          <Step x={770} y={30} width={135} title="Progressive deployment" detail={["Control exposure,", "verify outcomes"]} fill={colors.tealLight} accent={colors.teal} />
          <path d="M905 76H918" stroke={colors.line} strokeWidth="2" markerEnd="url(#devsecops-arrow)" />

          <Step x={920} y={30} width={180} title="Operate and observe" detail={["Health, change, access,", "capacity, recovery"]} fill={colors.amberLight} accent={colors.amber} />

          <path d="M1010 122V175H88V76" fill="none" stroke={colors.teal} strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#devsecops-arrow-teal)" />
          <text x="400" y="192" fill={colors.teal} fontSize="12" fontWeight="700">incidents and learning feed back into planning</text>

          <text x="20" y="236" fill={colors.muted} fontSize="12">Add a tool only when the failure it detects, its signal quality, and the action attached to a result are all named.</text>
        </svg>
      </div>
      <figcaption className="sr-only">Secure delivery runs plan, code, build, test, release, deploy, and operate in sequence, with incidents and learning from operations feeding back into planning.</figcaption>
    </figure>
  );
}
