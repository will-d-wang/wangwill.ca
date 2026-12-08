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

function Step({
  x,
  y,
  width,
  index,
  title,
  bullets,
  accent,
  fill,
}: {
  x: number;
  y: number;
  width: number;
  index: string;
  title: string;
  bullets: string[];
  accent: string;
  fill: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={width} height="190" rx="14" fill={fill} stroke={accent} strokeOpacity=".4" />
      <circle cx={x + 26} cy={y + 26} r="14" fill={accent} />
      <text x={x + 26} y={y + 31} textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">
        {index}
      </text>
      <text x={x + 48} y={y + 31} fill={colors.ink} fontSize="13.5" fontWeight="700">
        {title}
      </text>
      {bullets.map((line, i) => (
        <text key={line} x={x + 18} y={y + 60 + i * 24} fill={colors.muted} fontSize="10.5">
          {line}
        </text>
      ))}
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

export function K8sLatencyTriageFlow() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-300">
          Silent latency triage
        </p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">
          No errors, no logs — the rollout percentage is the first clue, not the app.
        </p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="k8s-latency-title k8s-latency-description"
          className="mx-auto block h-auto min-w-[920px] max-w-full"
          role="img"
          viewBox="0 0 1000 250"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="k8s-latency-title">A three-step triage for silent, error-free latency after a deploy</title>
          <desc id="k8s-latency-description">
            Step one correlates the affected percentage of traffic to the new ReplicaSet&apos;s share of pods rather
            than to users. Step two checks infrastructure signals the application never logs, such as CPU
            throttling or a new availability zone placement. Step three compares golden signals pod by pod to find
            whether the slowdown is concentrated in a subset rather than uniform.
          </desc>
          <defs>
            <marker id="lat-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
          </defs>

          <Step
            x={20}
            y={20}
            width={290}
            index="1"
            title="Correlate to rollout %"
            bullets={["kubectl rollout status", "new RS pod share ≈ 30%?", "reframe: not users, pods"]}
            accent={colors.blue}
            fill={colors.blueLight}
          />
          <path id="lat-f1" d="M310 115H335" stroke={colors.line} strokeWidth="2" markerEnd="url(#lat-arrow)" fill="none" />
          <Traffic pathId="lat-f1" color={colors.blue} dur="1.5s" />

          <Step
            x={337}
            y={20}
            width={290}
            index="2"
            title="Check infra signals"
            bullets={["CPU throttling (cAdvisor)", "new AZ / node pool?", "no app log line for this"]}
            accent={colors.teal}
            fill={colors.tealLight}
          />
          <path id="lat-f2" d="M627 115H652" stroke={colors.line} strokeWidth="2" markerEnd="url(#lat-arrow)" fill="none" />
          <Traffic pathId="lat-f2" color={colors.teal} dur="1.5s" begin="0.5s" />

          <Step
            x={654}
            y={20}
            width={290}
            index="3"
            title="Compare pod by pod"
            bullets={["golden signals per pod/RS", "concentrated vs. uniform", "warm-up, stale kube-proxy"]}
            accent={colors.amber}
            fill={colors.amberLight}
          />

          <text x="20" y="235" fill={colors.muted} fontSize="12">
            Zero errors with real latency is a resource or topology problem until proven otherwise.
          </text>
        </svg>
      </div>
      <figcaption className="sr-only">
        Triage silent post-deploy latency by first correlating the affected percentage to the new ReplicaSet&apos;s
        share of pods, then checking infrastructure signals the app never logs, then comparing golden signals pod by
        pod to localize the cause.
      </figcaption>
    </figure>
  );
}
