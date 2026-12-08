const colors = {
  ink: "#172b3a",
  muted: "#526777",
  line: "#a8bac2",
  blue: "#315c8c",
  blueLight: "#edf3fb",
  teal: "#0f766e",
  tealLight: "#e7f5f2",
  amber: "#a85d12",
  amberLight: "#fff4e5",
};

function Loop({
  x,
  y,
  title,
  accent,
  fill,
  steps,
  idPrefix,
}: {
  x: number;
  y: number;
  title: string;
  accent: string;
  fill: string;
  steps: string[];
  idPrefix: string;
}) {
  const stepWidth = 150;
  const gap = 20;
  return (
    <g>
      <text x={x} y={y - 10} fill={accent} fontSize="13" fontWeight="700">
        {title}
      </text>
      {steps.map((label, i) => (
        <g key={label}>
          <rect
            x={x + i * (stepWidth + gap)}
            y={y}
            width={stepWidth}
            height="56"
            rx="10"
            fill={fill}
            stroke={accent}
            strokeOpacity=".4"
          />
          <text
            x={x + i * (stepWidth + gap) + stepWidth / 2}
            y={y + 33}
            textAnchor="middle"
            fill={colors.ink}
            fontSize="11.5"
            fontWeight="700"
          >
            {label}
          </text>
          {i < steps.length - 1 && (
            <path
              id={`${idPrefix}-f${i}`}
              d={`M${x + i * (stepWidth + gap) + stepWidth} ${y + 28}H${x + (i + 1) * (stepWidth + gap)}`}
              stroke={colors.line}
              strokeWidth="2"
              markerEnd="url(#recon-arrow)"
              fill="none"
            />
          )}
        </g>
      ))}
      <path
        id={`${idPrefix}-return`}
        d={`M${x + (steps.length - 1) * (stepWidth + gap) + stepWidth / 2} ${y + 56}V${y + 80}H${x + stepWidth / 2}V${y + 56}`}
        stroke={accent}
        strokeWidth="2"
        strokeDasharray="4 4"
        markerEnd="url(#recon-arrow-accent)"
        fill="none"
      />
      <text x={x + stepWidth + gap} y={y + 96} fill={accent} fontSize="10" fontWeight="700">
        resync every interval — level-triggered, not edge-triggered
      </text>
    </g>
  );
}

function Traffic({ pathId, color, dur, begin = "0s" }: { pathId: string; color: string; dur: string; begin?: string }) {
  return (
    <circle r="4" fill={color}>
      <animateMotion dur={dur} begin={begin} repeatCount="indefinite">
        <mpath href={`#${pathId}`} />
      </animateMotion>
    </circle>
  );
}

export function K8sDeploymentReconciliation() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">Deployment rollout</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">
          Two chained, independently reconciling control loops — not one combined process.
        </p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="k8s-recon-title k8s-recon-description"
          className="mx-auto block h-auto min-w-[920px] max-w-full"
          role="img"
          viewBox="0 0 1000 340"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="k8s-recon-title">The Deployment and ReplicaSet controllers each run an independent watch-diff-act loop</title>
          <desc id="k8s-recon-description">
            The Deployment controller watches for spec changes and creates a new ReplicaSet, shifting replica counts
            between old and new according to the rollout strategy. The ReplicaSet controller independently watches
            for a mismatch between desired replica count and pods matching its label selector, creating or deleting
            pods to close the gap. Both loops resync continuously rather than acting once per event.
          </desc>
          <defs>
            <marker id="recon-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="recon-arrow-accent" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.blue} />
            </marker>
          </defs>

          <Loop
            x={20}
            y={40}
            title="Deployment controller"
            accent={colors.blue}
            fill={colors.blueLight}
            steps={["Watch Deployment spec", "Diff vs. ReplicaSets", "Shift replica split"]}
            idPrefix="dep"
          />
          <Traffic pathId="dep-f0" color={colors.blue} dur="1.4s" />
          <Traffic pathId="dep-f1" color={colors.blue} dur="1.4s" begin="0.5s" />
          <Traffic pathId="dep-return" color={colors.blue} dur="2.2s" begin="1s" />

          <path d="M265 170V200" stroke={colors.ink} strokeWidth="2" strokeDasharray="2 3" markerEnd="url(#recon-arrow)" />
          <text x="278" y="192" fill={colors.ink} fontSize="10" fontWeight="700">
            owns via ownerReferences
          </text>

          <Loop
            x={20}
            y={210}
            title="ReplicaSet controller"
            accent={colors.teal}
            fill={colors.tealLight}
            steps={["Watch label selector", "Count matching pods", "Create or delete pod"]}
            idPrefix="rs"
          />
          <Traffic pathId="rs-f0" color={colors.teal} dur="1.3s" begin="0.2s" />
          <Traffic pathId="rs-f1" color={colors.teal} dur="1.3s" begin="0.7s" />
          <Traffic pathId="rs-return" color={colors.teal} dur="2s" begin="1.2s" />

          <rect x="700" y="40" width="260" height="110" rx="12" fill={colors.amberLight} stroke={colors.amber} strokeOpacity=".4" />
          <text x="716" y="62" fill={colors.ink} fontSize="12" fontWeight="700">
            Rolling update, maxSurge/maxUnavailable
          </text>
          <rect x="716" y="76" width="228" height="14" rx="7" fill="#fff" stroke={colors.amber} />
          <rect x="716" y="76" width="68" height="14" rx="7" fill={colors.amber} opacity="0.85">
            <animate attributeName="width" values="228;68;228" dur="6s" repeatCount="indefinite" />
          </rect>
          <text x="716" y="104" fill={colors.muted} fontSize="10">
            old ReplicaSet scales down as new scales up
          </text>
          <text x="716" y="120" fill={colors.muted} fontSize="10">
            revisionHistoryLimit keeps old RS at 0, not deleted
          </text>
          <text x="716" y="136" fill={colors.muted} fontSize="10">
            rollout undo targets that retained history
          </text>
        </svg>
      </div>
      <figcaption className="sr-only">
        The Deployment controller manages ReplicaSets and the rollout split; the ReplicaSet controller independently
        reconciles pod count against its label selector. Both resync continuously rather than acting once.
      </figcaption>
    </figure>
  );
}
