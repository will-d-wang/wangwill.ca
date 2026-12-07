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
      <rect x={x} y={y} width={width} height="78" rx="14" fill={fill} stroke={accent} strokeOpacity=".35" />
      <rect x={x} y={y + 13} width="4" height="52" rx="2" fill={accent} />
      <text x={x + 14} y={y + 31} fill={colors.ink} fontSize="12.5" fontWeight="700">{title}</text>
      {detail.map((line, i) => (
        <text key={line} x={x + 14} y={y + 49 + i * 14} fill={colors.muted} fontSize="10.5">{line}</text>
      ))}
    </g>
  );
}

export function InfraSecRiskEvidenceLoop() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-rose-700 dark:text-rose-300">Connect risk to evidence</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">A control is useful when its owner can name the risk it reduces and show the evidence it operated.</p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="infra-sec-loop-title infra-sec-loop-description"
          className="mx-auto block h-auto min-w-[920px] max-w-full"
          role="img"
          viewBox="0 0 1180 300"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="infra-sec-loop-title">Business service and data lead through threats, risk, control objectives, implementation, evidence, and assessment, looping back on gaps and monitoring</title>
          <desc id="infra-sec-loop-description">
            Business service and data flow into threats and failure scenarios, then a risk statement and treatment, a control objective, a technical and procedural implementation, an evidence source, and an assessment of design and operation. An effective assessment moves to continuous monitoring, which loops back to the risk statement on change or failure. A gap routes to remediation or an accepted exception, which also loops back to the risk statement.
          </desc>
          <defs>
            <marker id="sec-loop-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="sec-loop-arrow-teal" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.teal} />
            </marker>
            <marker id="sec-loop-arrow-rose" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.rose} />
            </marker>
          </defs>

          <Step x={20} y={30} width={140} title="Business service and data" detail={["Assets, actors,", "trust boundaries"]} fill={colors.blueLight} accent={colors.blue} />
          <path d="M160 69H173" stroke={colors.line} strokeWidth="2" markerEnd="url(#sec-loop-arrow)" />

          <Step x={175} y={30} width={140} title="Threats and failure scenarios" detail={["Plausible loss,", "not scanner noise"]} fill={colors.amberLight} accent={colors.amber} />
          <path d="M315 69H328" stroke={colors.line} strokeWidth="2" markerEnd="url(#sec-loop-arrow)" />

          <Step x={330} y={30} width={150} title="Risk statement and treatment" detail={["What is accepted,", "mitigated, transferred"]} fill={colors.blueLight} accent={colors.blue} />
          <path d="M480 69H493" stroke={colors.line} strokeWidth="2" markerEnd="url(#sec-loop-arrow)" />

          <Step x={495} y={30} width={140} title="Control objective" detail={["Named, owned", "requirement"]} fill={colors.tealLight} accent={colors.teal} />
          <path d="M635 69H648" stroke={colors.line} strokeWidth="2" markerEnd="url(#sec-loop-arrow)" />

          <Step x={650} y={30} width={150} title="Technical and procedural implementation" detail={["Preventive, detective,", "or corrective"]} fill={colors.tealLight} accent={colors.teal} />
          <path d="M800 69H813" stroke={colors.line} strokeWidth="2" markerEnd="url(#sec-loop-arrow)" />

          <Step x={815} y={30} width={140} title="Evidence source" detail={["Collection, retention,", "access"]} fill={colors.blueLight} accent={colors.blue} />
          <path d="M955 69H968" stroke={colors.line} strokeWidth="2" markerEnd="url(#sec-loop-arrow)" />

          <Step x={970} y={30} width={190} title="Assessment of design and operation" detail={["Is the control", "effective?"]} fill={colors.amberLight} accent={colors.amber} />

          <path d="M1060 108V148" stroke={colors.teal} strokeWidth="2" markerEnd="url(#sec-loop-arrow-teal)" />
          <text x="1070" y="140" fill={colors.teal} fontSize="11" fontWeight="700">effective</text>
          <Step x={940} y={150} width={220} title="Continuous monitoring" detail={["Ongoing collection", "of evidence"]} fill={colors.tealLight} accent={colors.teal} />

          <path d="M1000 108 870 148" stroke={colors.rose} strokeWidth="2" markerEnd="url(#sec-loop-arrow-rose)" />
          <text x="880" y="140" fill={colors.rose} fontSize="11" fontWeight="700">gap</text>
          <Step x={650} y={150} width={220} title="Remediation or accepted exception" detail={["Owner, scope,", "expiry, compensating control"]} fill={colors.roseLight} accent={colors.rose} />

          <path d="M940 189H875" stroke={colors.line} strokeWidth="2" markerEnd="url(#sec-loop-arrow)" />
          <text x="890" y="206" fill={colors.muted} fontSize="10.5">change or failure</text>

          <path d="M650 189H490C440 189 440 108 465 69" fill="none" stroke={colors.line} strokeWidth="2" markerEnd="url(#sec-loop-arrow)" />

          <text x="20" y="266" fill={colors.muted} fontSize="12">Begin with the service, data, actors, and plausible loss — not a scanner finding or a framework identifier.</text>
        </svg>
      </div>
      <figcaption className="sr-only">Business service and data lead through threats, a risk statement, a control objective, implementation, evidence, and assessment; effective controls move to continuous monitoring, gaps move to remediation or an accepted exception, and both loop back into the risk statement.</figcaption>
    </figure>
  );
}
