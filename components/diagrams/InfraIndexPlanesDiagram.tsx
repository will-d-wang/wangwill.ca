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
  slate: "#64748b",
  slateLight: "#f1f5f9",
};

function Node({
  x,
  y,
  width,
  lines,
  fill,
  accent,
}: {
  x: number;
  y: number;
  width: number;
  lines: string[];
  fill: string;
  accent: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={width} height="56" rx="12" fill={fill} stroke={accent} strokeWidth="1.25" />
      {lines.map((line, i) => (
        <text key={line} x={x + width / 2} y={y + 24 + i * 15} fill={colors.ink} fontSize="12" fontWeight="600" textAnchor="middle">{line}</text>
      ))}
    </g>
  );
}

export function InfraIndexPlanesDiagram() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">Planes and layers of a cloud foundation</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">Governance drives the control plane, which provisions the data plane; telemetry and recovery flow back through operations.</p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="infra-planes-title infra-planes-description"
          className="mx-auto block h-auto min-w-[920px] max-w-full"
          role="img"
          viewBox="0 0 1200 460"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="infra-planes-title">Organization governance, control plane, workload and data plane, and operations plane, with telemetry and recovery feedback</title>
          <desc id="infra-planes-description">
            Organization governance contains organization and accounts, identity and policy, and cost, audit, and compliance. Organization and accounts feeds Git and IaC in the control plane; identity and cost feed plan, policy, and approval. Git and IaC flows to plan, policy, and approval, then to cloud and cluster APIs, which provisions DNS and networks, compute and Kubernetes, databases and storage, and queues and managed services in the workload and data plane. All four workload components send telemetry to logs, metrics, traces, and audit in the operations plane, which feeds backup, recovery, and incident tooling. Backup sends tested recovery back into the workload and data plane.
          </desc>
          <defs>
            <marker id="planes-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="planes-arrow-teal" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.teal} />
            </marker>
            <marker id="planes-arrow-amber" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.amber} />
            </marker>
          </defs>

          {/* Governance panel */}
          <rect x="30" y="30" width="700" height="110" rx="16" fill={colors.slateLight} stroke={colors.slate} strokeWidth="1.25" />
          <text x="46" y="46" fill={colors.slate} fontSize="10.5" fontWeight="700" letterSpacing="1">ORGANIZATION GOVERNANCE</text>
          <Node x={55} y={58} width={190} lines={["Organization", "and accounts"]} fill="#fff" accent={colors.slate} />
          <Node x={265} y={58} width={190} lines={["Identity and policy"]} fill="#fff" accent={colors.slate} />
          <Node x={475} y={58} width={190} lines={["Cost, audit, and", "compliance"]} fill="#fff" accent={colors.slate} />

          {/* Control panel */}
          <rect x="30" y="170" width="700" height="110" rx="16" fill={colors.blueLight} stroke={colors.blue} strokeWidth="1.25" />
          <text x="46" y="186" fill={colors.blue} fontSize="10.5" fontWeight="700" letterSpacing="1">CONTROL PLANE</text>
          <Node x={55} y={198} width={190} lines={["Git and IaC"]} fill="#fff" accent={colors.blue} />
          <Node x={265} y={198} width={190} lines={["Plan, policy, and", "approval"]} fill="#fff" accent={colors.blue} />
          <Node x={475} y={198} width={190} lines={["Cloud and cluster APIs"]} fill="#fff" accent={colors.blue} />

          {/* Data panel */}
          <rect x="30" y="310" width="700" height="110" rx="16" fill={colors.tealLight} stroke={colors.teal} strokeWidth="1.25" />
          <text x="46" y="326" fill={colors.teal} fontSize="10.5" fontWeight="700" letterSpacing="1">WORKLOAD AND DATA PLANE</text>
          <Node x={50} y={338} width={150} lines={["DNS, edge, and", "networks"]} fill="#fff" accent={colors.teal} />
          <Node x={215} y={338} width={150} lines={["Compute and", "Kubernetes"]} fill="#fff" accent={colors.teal} />
          <Node x={380} y={338} width={150} lines={["Databases and", "storage"]} fill="#fff" accent={colors.teal} />
          <Node x={545} y={338} width={150} lines={["Queues and managed", "services"]} fill="#fff" accent={colors.teal} />

          {/* Operations panel */}
          <rect x="760" y="170" width="230" height="250" rx="16" fill={colors.amberLight} stroke={colors.amber} strokeWidth="1.25" />
          <text x="776" y="186" fill={colors.amber} fontSize="10.5" fontWeight="700" letterSpacing="1">OPERATIONS PLANE</text>
          <Node x={780} y={205} width={190} lines={["Logs, metrics, traces,", "and audit"]} fill="#fff" accent={colors.amber} />
          <Node x={780} y={320} width={190} lines={["Backup, recovery, and", "incident tooling"]} fill="#fff" accent={colors.amber} />

          {/* Governance -> Control */}
          <path d="M150 114V198" fill="none" stroke={colors.line} strokeWidth="2" markerEnd="url(#planes-arrow)" />
          <path d="M360 114V198" fill="none" stroke={colors.line} strokeWidth="2" markerEnd="url(#planes-arrow)" />
          <path d="M570 114C570 150 400 170 390 198" fill="none" stroke={colors.line} strokeWidth="2" markerEnd="url(#planes-arrow)" />

          {/* Control plane internal */}
          <path d="M245 226H265" stroke={colors.line} strokeWidth="2" markerEnd="url(#planes-arrow)" />
          <path d="M455 226H475" stroke={colors.line} strokeWidth="2" markerEnd="url(#planes-arrow)" />

          {/* Control -> Data fan-out */}
          <path d="M570 254C460 290 200 300 125 338" fill="none" stroke={colors.line} strokeWidth="2" markerEnd="url(#planes-arrow)" />
          <path d="M570 254C500 290 340 300 290 338" fill="none" stroke={colors.line} strokeWidth="2" markerEnd="url(#planes-arrow)" />
          <path d="M570 254C555 290 470 300 455 338" fill="none" stroke={colors.line} strokeWidth="2" markerEnd="url(#planes-arrow)" />
          <path d="M570 254C585 290 610 300 620 338" fill="none" stroke={colors.line} strokeWidth="2" markerEnd="url(#planes-arrow)" />

          {/* Telemetry (dashed) into operations */}
          <path d="M200 366C470 366 470 215 780 215" fill="none" stroke={colors.teal} strokeWidth="1.5" strokeDasharray="5 5" markerEnd="url(#planes-arrow-teal)" />
          <path d="M365 366C540 366 540 228 780 228" fill="none" stroke={colors.teal} strokeWidth="1.5" strokeDasharray="5 5" markerEnd="url(#planes-arrow-teal)" />
          <path d="M530 366C620 366 620 241 780 241" fill="none" stroke={colors.teal} strokeWidth="1.5" strokeDasharray="5 5" markerEnd="url(#planes-arrow-teal)" />
          <path d="M695 366C730 366 730 254 780 254" fill="none" stroke={colors.teal} strokeWidth="1.5" strokeDasharray="5 5" markerEnd="url(#planes-arrow-teal)" />
          <text x="760" y="166" fill={colors.teal} fontSize="11" fontWeight="700" textAnchor="end">telemetry</text>

          {/* Operations internal */}
          <path d="M875 261V320" stroke={colors.line} strokeWidth="2" markerEnd="url(#planes-arrow)" />

          {/* Backup -> tested recovery back into Data plane */}
          <path d="M780 348H730" fill="none" stroke={colors.amber} strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#planes-arrow-amber)" />
          <text x="745" y="365" fill={colors.amber} fontSize="11" fontWeight="700" textAnchor="middle">tested recovery</text>

          <text x="30" y="448" fill={colors.muted} fontSize="12">A control-plane outage should not stop healthy workloads; a compromised workload should not change the foundation.</text>
        </svg>
      </div>
      <figcaption className="sr-only">Organization governance feeds the control plane, which provisions network, compute, database, and queue components in the workload and data plane; those components send telemetry to the operations plane, which performs backup and recovery and sends tested recovery back into the data plane.</figcaption>
    </figure>
  );
}
