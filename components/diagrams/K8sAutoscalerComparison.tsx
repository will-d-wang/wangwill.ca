import type { ReactElement } from "react";

const colors = {
  ink: "#172b3a",
  muted: "#526777",
  blue: "#315c8c",
  blueLight: "#edf3fb",
  teal: "#0f766e",
  tealLight: "#e7f5f2",
  amber: "#a85d12",
  amberLight: "#fff4e5",
  rose: "#a43e51",
};

function Panel({
  x,
  title,
  mechanism,
  avoid,
  accent,
  fill,
  children,
}: {
  x: number;
  title: string;
  mechanism: string;
  avoid: string[];
  accent: string;
  fill: string;
  children: ReactElement;
}) {
  return (
    <g>
      <rect x={x} y="10" width="300" height="230" rx="14" fill={fill} stroke={accent} strokeOpacity=".4" />
      <rect x={x} y="23" width="4" height="22" rx="2" fill={accent} />
      <text x={x + 16} y="40" fill={colors.ink} fontSize="15" fontWeight="800">
        {title}
      </text>
      <text x={x + 16} y="58" fill={colors.muted} fontSize="10.5">
        {mechanism}
      </text>
      {children}
      <text x={x + 16} y="208" fill={accent} fontSize="10" fontWeight="700">
        Don&apos;t use when:
      </text>
      {avoid.map((line, i) => (
        <text key={line} x={x + 16} y={222 + i * 13} fill={colors.muted} fontSize="9.5">
          {line}
        </text>
      ))}
    </g>
  );
}

export function K8sAutoscalerComparison() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">
          HPA vs. VPA vs. Karpenter
        </p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">
          Three different scaling axes: replica count, per-pod resources, and node capacity.
        </p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="k8s-autoscaler-title k8s-autoscaler-description"
          className="mx-auto block h-auto min-w-[920px] max-w-full"
          role="img"
          viewBox="0 0 960 260"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="k8s-autoscaler-title">HPA scales replica count, VPA resizes a pod&apos;s resources, Karpenter provisions nodes</title>
          <desc id="k8s-autoscaler-description">
            HPA adds and removes pod replicas as a metric crosses its target. VPA changes a pod&apos;s resource
            requests and limits, which in Auto mode requires evicting and recreating the pod. Karpenter provisions
            right-sized nodes directly against pending pod scheduling requirements rather than scaling a fixed node
            group.
          </desc>

          <Panel
            x={10}
            title="HPA"
            mechanism="Scales replica count off a metric"
            avoid={["Workload can't split across replicas,", "or the metric is noisy enough to thrash."]}
            accent={colors.blue}
            fill={colors.blueLight}
          >
            <g>
              {[0, 1, 2].map((i) => (
                <rect key={i} x={30 + i * 34} y="120" width="24" height="24" rx="5" fill={colors.blue}>
                  <animate
                    attributeName="opacity"
                    values={i === 2 ? "0;0;1;1;0" : "1"}
                    dur="4s"
                    repeatCount="indefinite"
                  />
                </rect>
              ))}
              <text x="30" y="170" fill={colors.muted} fontSize="9.5">
                replicas: 2 → 3 as load rises
              </text>
            </g>
          </Panel>

          <Panel
            x={330}
            title="VPA"
            mechanism="Resizes one pod's request/limit"
            avoid={["Latency-sensitive singleton (Auto mode", "restarts it), or paired with HPA on CPU."]}
            accent={colors.teal}
            fill={colors.tealLight}
          >
            <g>
              <rect x="350" y="130" width="40" height="22" rx="5" fill={colors.teal}>
                <animate attributeName="width" values="40;72;40" dur="4s" repeatCount="indefinite" />
                <animate attributeName="height" values="22;34;22" dur="4s" repeatCount="indefinite" />
                <animate attributeName="y" values="130;118;130" dur="4s" repeatCount="indefinite" />
              </rect>
              <text x="350" y="178" fill={colors.muted} fontSize="9.5">
                request resized — pod evicted,
              </text>
              <text x="350" y="190" fill={colors.muted} fontSize="9.5">
                recreated in Auto mode
              </text>
            </g>
          </Panel>

          <Panel
            x={650}
            title="Karpenter"
            mechanism="Provisions nodes for pending pods"
            avoid={["Node composition must stay within a", "pre-approved, audited instance/AMI set."]}
            accent={colors.amber}
            fill={colors.amberLight}
          >
            <g>
              <rect x="670" y="140" width="70" height="24" rx="6" fill="#fff" stroke={colors.amber} strokeDasharray="4 3" opacity="0.5">
                <animate attributeName="opacity" values="0.5;0.5;1;1" dur="4s" repeatCount="indefinite" />
                <animate attributeName="stroke-dasharray" values="4 3;4 3;0 0;0 0" dur="4s" repeatCount="indefinite" />
              </rect>
              <text x="705" y="156" textAnchor="middle" fill={colors.ink} fontSize="9.5" fontWeight="700">
                new node
              </text>
              <text x="670" y="182" fill={colors.muted} fontSize="9.5">
                pending pod triggers a
              </text>
              <text x="670" y="194" fill={colors.muted} fontSize="9.5">
                right-sized node, not a group
              </text>
            </g>
          </Panel>
        </svg>
      </div>
      <figcaption className="sr-only">
        HPA scales replica count, VPA resizes a pod&apos;s own resource requests and limits with a restart in Auto
        mode, and Karpenter provisions right-sized nodes directly against pending pod scheduling requirements.
      </figcaption>
    </figure>
  );
}
