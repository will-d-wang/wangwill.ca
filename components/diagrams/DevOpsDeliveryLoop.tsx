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
      <rect x={x} y={y} width={width} height="80" rx="14" fill={fill} stroke={accent} strokeOpacity=".35" />
      <rect x={x} y={y + 13} width="4" height="54" rx="2" fill={accent} />
      <text x={x + 16} y={y + 32} fill={colors.ink} fontSize="13" fontWeight="700">{title}</text>
      {detail.map((line, i) => (
        <text key={line} x={x + 16} y={y + 50 + i * 15} fill={colors.muted} fontSize="11">{line}</text>
      ))}
    </g>
  );
}

export function DevOpsDeliveryLoop() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">Two delivery paths, one control system</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">The normal path delivers value; the recovery path restores service through the same controls.</p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="devops-loop-title devops-loop-description"
          className="mx-auto block h-auto min-w-[900px] max-w-full"
          role="img"
          viewBox="0 0 1160 400"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="devops-loop-title">Idea to production outcome, with a recovery path and a learning feedback loop</title>
          <desc id="devops-loop-description">
            An idea becomes a small code change, which is built and fast-tested, turned into an immutable artifact with provenance, verified against policy, and progressively deployed, then observed in production. If the outcome is healthy, the rollout completes. If there is a regression, the team mitigates or rolls back, then runs an emergency change through the same deployment controls back into progressive deployment. A dashed line carries learning from the observed outcome back to the original idea.
          </desc>
          <defs>
            <marker id="devops-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="devops-arrow-teal" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.teal} />
            </marker>
            <marker id="devops-arrow-rose" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.rose} />
            </marker>
            <marker id="devops-arrow-amber" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.amber} />
            </marker>
          </defs>

          <Step x={30} y={40} width={140} title="Idea and work item" detail={["Backlog item or", "incident trigger"]} fill={colors.blueLight} accent={colors.blue} />
          <path d="M170 80H184" stroke={colors.line} strokeWidth="2" markerEnd="url(#devops-arrow)" />

          <Step x={186} y={40} width={140} title="Small code change" detail={["Reviewed, scoped", "pull request"]} fill={colors.tealLight} accent={colors.teal} />
          <path d="M326 80H340" stroke={colors.line} strokeWidth="2" markerEnd="url(#devops-arrow)" />

          <Step x={342} y={40} width={140} title="Build and fast tests" detail={["Compile, unit,", "and fast checks"]} fill={colors.blueLight} accent={colors.blue} />
          <path d="M482 80H496" stroke={colors.line} strokeWidth="2" markerEnd="url(#devops-arrow)" />

          <Step x={498} y={40} width={140} title="Immutable artifact" detail={["Provenance record,", "SBOM attached"]} fill={colors.tealLight} accent={colors.teal} />
          <path d="M638 80H652" stroke={colors.line} strokeWidth="2" markerEnd="url(#devops-arrow)" />

          <Step x={654} y={40} width={140} title="Policy verification" detail={["Checks before", "deployment"]} fill={colors.blueLight} accent={colors.blue} />
          <path d="M794 80H808" stroke={colors.line} strokeWidth="2" markerEnd="url(#devops-arrow)" />

          <Step x={810} y={40} width={140} title="Progressive deployment" detail={["Canary or staged", "rollout"]} fill={colors.tealLight} accent={colors.teal} />
          <path d="M950 80H964" stroke={colors.line} strokeWidth="2" markerEnd="url(#devops-arrow)" />

          <Step x={966} y={40} width={140} title="Observe user outcome" detail={["Health signals from", "production"]} fill={colors.blueLight} accent={colors.blue} />

          <path d="M1036 120V148" stroke={colors.teal} strokeWidth="2" markerEnd="url(#devops-arrow-teal)" />
          <text x="1046" y="140" fill={colors.teal} fontSize="11" fontWeight="700">healthy</text>
          <Step x={960} y={150} width={150} title="Complete rollout" detail={["Finish the release"]} fill={colors.tealLight} accent={colors.teal} />

          <path d="M996 120 870 148" stroke={colors.rose} strokeWidth="2" markerEnd="url(#devops-arrow-rose)" />
          <text x="880" y="140" fill={colors.rose} fontSize="11" fontWeight="700">regression</text>
          <Step x={760} y={150} width={190} title="Mitigate or roll back" detail={["Stop the bleeding,", "stabilize service"]} fill={colors.roseLight} accent={colors.rose} />

          <path d="M760 190H586" stroke={colors.line} strokeWidth="2" markerEnd="url(#devops-arrow)" />
          <Step x={390} y={150} width={196} title="Emergency change" detail={["Same version control,", "artifact, and audit path"]} fill={colors.amberLight} accent={colors.amber} />

          <path d="M488 150C488 100 700 60 808 68" fill="none" stroke={colors.amber} strokeWidth="2" markerEnd="url(#devops-arrow-amber)" />
          <text x="520" y="105" fill={colors.amber} fontSize="11" fontWeight="700">re-enters progressive deployment</text>

          <path d="M1036 230V300H100V120" fill="none" stroke={colors.teal} strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#devops-arrow-teal)" />
          <text x="420" y="316" fill={colors.teal} fontSize="12" fontWeight="700">learning carries back into the next idea</text>

          <text x="30" y="372" fill={colors.muted} fontSize="12">A fast feature pipeline with a slow emergency path is not high-performing delivery — both paths share one set of controls.</text>
        </svg>
      </div>
      <figcaption className="sr-only">An idea moves through code, build, artifact, policy verification, and progressive deployment to an observed outcome; a healthy outcome completes rollout, while a regression triggers mitigation and an emergency change back into deployment, and learning feeds back to the next idea.</figcaption>
    </figure>
  );
}
