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
  rose: "#a43e51",
  roseLight: "#fff0f1",
};

function Gate({
  x,
  title,
  tools,
  accent,
  fill,
}: {
  x: number;
  title: string;
  tools: string;
  accent: string;
  fill: string;
}) {
  return (
    <g>
      <rect x={x} y="40" width="200" height="140" rx="12" fill={fill} stroke={accent} strokeOpacity=".45" />
      <text x={x + 100} y="66" textAnchor="middle" fill={colors.ink} fontSize="12.5" fontWeight="700">
        {title}
      </text>
      <text x={x + 100} y="86" textAnchor="middle" fill={colors.muted} fontSize="10">
        {tools}
      </text>
      <line x1={x} y1="40" x2={x} y2="180" stroke={accent} strokeWidth="3" />
    </g>
  );
}

function Traffic({ pathId, color, dur, begin = "0s" }: { pathId: string; color: string; dur: string; begin?: string }) {
  return (
    <circle r="5" fill={color}>
      <animateMotion dur={dur} begin={begin} repeatCount="indefinite">
        <mpath href={`#${pathId}`} />
      </animateMotion>
    </circle>
  );
}

export function K8sRuntimeSecurityLayers() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-rose-700 dark:text-rose-300">
          Runtime security, layered
        </p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">
          Four independent controls, each covering a failure mode the others miss.
        </p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="k8s-security-title k8s-security-description"
          className="mx-auto block h-auto min-w-[920px] max-w-full"
          role="img"
          viewBox="0 0 1000 260"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="k8s-security-title">A legitimate pod passes four security gates while a compromised workload is caught at runtime detection</title>
          <desc id="k8s-security-description">
            A pod spec passes admission policy, kernel confinement, runtime anomaly detection, and network
            segmentation to reach a running workload. A compromised container attempting unusual process behavior
            passes the first two static gates but is caught by runtime anomaly detection before it can move
            laterally through the network segmentation layer.
          </desc>
          <defs>
            <marker id="sec-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
          </defs>

          <Gate x={40} title="Admission policy" tools="PSA, OPA/Gatekeeper, Kyverno" accent={colors.blue} fill={colors.blueLight} />
          <Gate x={260} title="Kernel confinement" tools="seccomp, AppArmor, non-root" accent={colors.teal} fill={colors.tealLight} />
          <Gate x={480} title="Runtime detection" tools="Falco, eBPF / Tetragon" accent={colors.amber} fill={colors.amberLight} />
          <Gate x={700} title="Network segmentation" tools="NetworkPolicy, east-west limits" accent={colors.rose} fill={colors.roseLight} />

          <path id="sec-ok" d="M20 100H960" stroke={colors.line} strokeWidth="2" markerEnd="url(#sec-arrow)" fill="none" />
          <Traffic pathId="sec-ok" color={colors.teal} dur="3.4s" />
          <text x="20" y="210" fill={colors.teal} fontSize="11" fontWeight="700">
            legitimate pod — passes every gate, reaches a running workload
          </text>

          <path id="sec-bad" d="M20 150H560" stroke={colors.rose} strokeWidth="2" strokeDasharray="5 5" fill="none" />
          <Traffic pathId="sec-bad" color={colors.rose} dur="2.4s" begin="0.6s" />
          <circle cx="560" cy="150" r="11" fill="none" stroke={colors.rose} strokeWidth="2.5" />
          <path d="M553.5 143.5 566.5 156.5M566.5 143.5 553.5 156.5" stroke={colors.rose} strokeWidth="2.5" />
          <text x="20" y="232" fill={colors.rose} fontSize="11" fontWeight="700">
            compromised container — passes static admission and kernel checks, caught by runtime anomaly detection
          </text>
        </svg>
      </div>
      <figcaption className="sr-only">
        Admission policy, kernel confinement, runtime anomaly detection, and network segmentation form independent
        layers; a compromised container that passes static checks is caught at the runtime detection layer before
        lateral movement.
      </figcaption>
    </figure>
  );
}
