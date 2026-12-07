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
      <rect x={x} y={y} width={width} height="86" rx="14" fill={fill} stroke={accent} strokeOpacity=".35" />
      <rect x={x} y={y + 13} width="4" height="60" rx="2" fill={accent} />
      <text x={x + 14} y={y + 32} fill={colors.ink} fontSize="13" fontWeight="700">{title}</text>
      {detail.map((line, i) => (
        <text key={line} x={x + 14} y={y + 50 + i * 14} fill={colors.muted} fontSize="11">{line}</text>
      ))}
    </g>
  );
}

export function SecurityIndexLifecycle() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-rose-700 dark:text-rose-300">Security lifecycle</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">Incidents and change continuously revise the threat model, not just the original design.</p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="security-lifecycle-title security-lifecycle-description"
          className="mx-auto block h-auto min-w-[760px] max-w-full"
          role="img"
          viewBox="0 0 980 260"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="security-lifecycle-title">Assets and data flows lead through threat modeling, secure design, code and dependency controls, verification, and runtime detection, looping back to the threat model</title>
          <desc id="security-lifecycle-description">
            Assets and data flows feed a threat model, which informs secure design, then code and dependency controls, then verification, then runtime detection and response. A dashed line carries incidents and change from runtime detection back to the threat model.
          </desc>
          <defs>
            <marker id="sec-lifecycle-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="sec-lifecycle-arrow-rose" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.rose} />
            </marker>
          </defs>

          <Step x={20} y={30} width={140} title="Assets and data flows" detail={["What matters,", "and how it moves"]} fill={colors.blueLight} accent={colors.blue} />
          <path d="M160 73H173" stroke={colors.line} strokeWidth="2" markerEnd="url(#sec-lifecycle-arrow)" />

          <Step x={175} y={30} width={140} title="Threat model" detail={["Threats, mitigations,", "residual risk"]} fill={colors.roseLight} accent={colors.rose} />
          <path d="M315 73H328" stroke={colors.line} strokeWidth="2" markerEnd="url(#sec-lifecycle-arrow)" />

          <Step x={330} y={30} width={140} title="Secure design" detail={["Boundaries and", "controls chosen up front"]} fill={colors.blueLight} accent={colors.blue} />
          <path d="M470 73H483" stroke={colors.line} strokeWidth="2" markerEnd="url(#sec-lifecycle-arrow)" />

          <Step x={485} y={30} width={160} title="Code and dependency controls" detail={["Deterministic checks", "plus human review"]} fill={colors.tealLight} accent={colors.teal} />
          <path d="M645 73H658" stroke={colors.line} strokeWidth="2" markerEnd="url(#sec-lifecycle-arrow)" />

          <Step x={660} y={30} width={140} title="Verification" detail={["Test security", "properties directly"]} fill={colors.blueLight} accent={colors.blue} />
          <path d="M800 73H813" stroke={colors.line} strokeWidth="2" markerEnd="url(#sec-lifecycle-arrow)" />

          <Step x={815} y={30} width={145} title="Runtime detection and response" detail={["Live monitoring", "and incident handling"]} fill={colors.amberLight} accent={colors.amber} />

          <path d="M887 116V170H245V73" fill="none" stroke={colors.rose} strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#sec-lifecycle-arrow-rose)" />
          <text x="360" y="186" fill={colors.rose} fontSize="12" fontWeight="700">incidents and change revise the threat model</text>

          <text x="20" y="236" fill={colors.muted} fontSize="12">Choose controls and evidence proportionate to risk, starting from assets, actors, and credible threats.</text>
        </svg>
      </div>
      <figcaption className="sr-only">Assets and data flows lead through threat modeling, secure design, code and dependency controls, verification, and runtime detection and response, with incidents and change looping back to revise the threat model.</figcaption>
    </figure>
  );
}
