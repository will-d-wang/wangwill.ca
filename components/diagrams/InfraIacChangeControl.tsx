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

export function InfraIacChangeControl() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">The IaC change-control system</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">The plan is a reviewed change artifact; drift is detected and either absorbed or investigated.</p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="iac-change-control-title iac-change-control-description"
          className="mx-auto block h-auto min-w-[920px] max-w-full"
          role="img"
          viewBox="0 0 1180 300"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="iac-change-control-title">Versioned configuration flows through validation, planning, policy, review, and apply, then is monitored for drift</title>
          <desc id="iac-change-control-description">
            Versioned configuration is formatted, validated, and tested, then planned against protected state. The plan passes policy and cost checks, then human review of intent and blast radius, then an apply of the approved plan against the cloud control plane. Post-apply verification follows, then drift and configuration monitoring. Expected change loops back to versioned configuration; unauthorized change routes to investigate and reconcile.
          </desc>
          <defs>
            <marker id="iac-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="iac-arrow-teal" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.teal} />
            </marker>
            <marker id="iac-arrow-rose" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.rose} />
            </marker>
          </defs>

          <Step x={20} y={30} width={130} title="Versioned config" detail={["Source of", "desired state"]} fill={colors.blueLight} accent={colors.blue} />
          <path d="M150 69H163" stroke={colors.line} strokeWidth="2" markerEnd="url(#iac-arrow)" />

          <Step x={165} y={30} width={130} title="Format, validate, test" detail={["Syntax and schema", "checks"]} fill={colors.tealLight} accent={colors.teal} />
          <path d="M295 69H308" stroke={colors.line} strokeWidth="2" markerEnd="url(#iac-arrow)" />

          <Step x={310} y={30} width={130} title="Plan vs. protected state" detail={["Concrete add, change,", "or replace"]} fill={colors.blueLight} accent={colors.blue} />
          <path d="M440 69H453" stroke={colors.line} strokeWidth="2" markerEnd="url(#iac-arrow)" />

          <Step x={455} y={30} width={130} title="Policy and cost checks" detail={["Automated", "guardrails"]} fill={colors.tealLight} accent={colors.teal} />
          <path d="M585 69H598" stroke={colors.line} strokeWidth="2" markerEnd="url(#iac-arrow)" />

          <Step x={600} y={30} width={150} title="Human review" detail={["Intent and blast", "radius"]} fill={colors.blueLight} accent={colors.blue} />
          <path d="M750 69H763" stroke={colors.line} strokeWidth="2" markerEnd="url(#iac-arrow)" />

          <Step x={765} y={30} width={130} title="Apply approved plan" detail={["The reviewed", "artifact, not a new plan"]} fill={colors.tealLight} accent={colors.teal} />
          <path d="M895 69H908" stroke={colors.line} strokeWidth="2" markerEnd="url(#iac-arrow)" />

          <Step x={910} y={30} width={150} title="Cloud control plane" detail={["Resources", "actually change"]} fill={colors.amberLight} accent={colors.amber} />

          <path d="M985 108V148" stroke={colors.line} strokeWidth="2" markerEnd="url(#iac-arrow)" />

          <Step x={765} y={150} width={150} title="Post-apply verification" detail={["Confirms the", "applied result"]} fill={colors.amberLight} accent={colors.amber} />
          <path d="M765 189H610" stroke={colors.line} strokeWidth="2" markerEnd="url(#iac-arrow)" />

          <Step x={440} y={150} width={170} title="Drift and config monitoring" detail={["Scheduled detection", "of divergence"]} fill={colors.blueLight} accent={colors.blue} />

          <path d="M525 150V130C525 120 300 105 150 108" fill="none" stroke={colors.teal} strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#iac-arrow-teal)" />
          <text x="230" y="118" fill={colors.teal} fontSize="11" fontWeight="700">expected change</text>

          <path d="M440 189H270" stroke={colors.rose} strokeWidth="2" markerEnd="url(#iac-arrow-rose)" />
          <text x="300" y="206" fill={colors.rose} fontSize="11" fontWeight="700">unauthorized change</text>
          <Step x={70} y={150} width={200} title="Investigate and reconcile" detail={["Break-glass review,", "return to declared state"]} fill={colors.roseLight} accent={colors.rose} />

          <text x="20" y="270" fill={colors.muted} fontSize="12">Protect plan files as sensitive — a saved plan can contain the same kinds of values found in state.</text>
        </svg>
      </div>
      <figcaption className="sr-only">Versioned configuration is validated, planned, policy-checked, reviewed, and applied to the cloud control plane, then verified and monitored for drift; expected change loops back to configuration, while unauthorized change is investigated and reconciled.</figcaption>
    </figure>
  );
}
