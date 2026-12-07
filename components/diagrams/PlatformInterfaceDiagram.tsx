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
  height,
  lines,
  fill,
  accent,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  lines: string[];
  fill: string;
  accent: string;
}) {
  const startY = y + height / 2 - ((lines.length - 1) * 15) / 2 + 4;
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} rx="12" fill={fill} stroke={accent} strokeWidth="1.25" />
      {lines.map((line, i) => (
        <text key={line} x={x + width / 2} y={startY + i * 15} fill={colors.ink} fontSize="12.5" fontWeight="600" textAnchor="middle">{line}</text>
      ))}
    </g>
  );
}

export function PlatformInterfaceDiagram() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">The platform as an interface</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">Telemetry from running workloads and user journeys feeds back into platform priorities and SLOs.</p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="platform-interface-title platform-interface-description"
          className="mx-auto block h-auto min-w-[900px] max-w-full"
          role="img"
          viewBox="0 0 1180 400"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="platform-interface-title">Developers request capabilities through a portal, which orchestration composes from templates, policy, and runtime, producing workloads whose telemetry sets platform priorities</title>
          <desc id="platform-interface-description">
            Developers and product teams discover and request capabilities through a portal, CLI, API, and documentation layer. That layer calls platform orchestration, which composes service templates and delivery workflows, policy and identity and secrets and evidence, and runtime and data capabilities. All three feed the cloud and infrastructure control planes, producing running workloads. Workloads send health, usage, and cost telemetry, and the portal sends journey and feedback telemetry, both into platform telemetry, which sets priorities and SLOs back into orchestration.
          </desc>
          <defs>
            <marker id="platform-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="platform-arrow-teal" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.teal} />
            </marker>
          </defs>

          <Node x={30} y={30} width={190} height={60} lines={["Developers and", "product teams"]} fill={colors.slateLight} accent={colors.slate} />
          <path d="M220 60H243" stroke={colors.line} strokeWidth="2" markerEnd="url(#platform-arrow)" />
          <text x="225" y="50" fill={colors.muted} fontSize="10.5">discover + request</text>

          <Node x={245} y={30} width={220} height={60} lines={["Portal, CLI, API,", "documentation"]} fill={colors.blueLight} accent={colors.blue} />
          <path d="M465 60H478" stroke={colors.line} strokeWidth="2" markerEnd="url(#platform-arrow)" />

          <Node x={480} y={30} width={200} height={60} lines={["Platform orchestration"]} fill={colors.tealLight} accent={colors.teal} />

          <path d="M580 90V120H340V148" fill="none" stroke={colors.line} strokeWidth="2" markerEnd="url(#platform-arrow)" />
          <Node x={240} y={150} width={200} height={60} lines={["Service templates and", "delivery workflows"]} fill={colors.blueLight} accent={colors.blue} />

          <path d="M580 90V148" stroke={colors.line} strokeWidth="2" markerEnd="url(#platform-arrow)" />
          <Node x={480} y={150} width={200} height={60} lines={["Policy, identity, secrets,", "and evidence"]} fill={colors.blueLight} accent={colors.blue} />

          <path d="M580 90V120H820V148" fill="none" stroke={colors.line} strokeWidth="2" markerEnd="url(#platform-arrow)" />
          <Node x={720} y={150} width={200} height={60} lines={["Runtime and data", "capabilities"]} fill={colors.blueLight} accent={colors.blue} />

          <path d="M340 210V230H560V256" fill="none" stroke={colors.line} strokeWidth="2" markerEnd="url(#platform-arrow)" />
          <path d="M580 210V256" stroke={colors.line} strokeWidth="2" markerEnd="url(#platform-arrow)" />
          <path d="M820 210V230H600V256" fill="none" stroke={colors.line} strokeWidth="2" markerEnd="url(#platform-arrow)" />

          <Node x={460} y={258} width={240} height={60} lines={["Cloud and infrastructure", "control planes"]} fill={colors.amberLight} accent={colors.amber} />
          <path d="M580 318V346" stroke={colors.line} strokeWidth="2" markerEnd="url(#platform-arrow)" />

          <Node x={480} y={348} width={200} height={40} lines={["Running workloads"]} fill={colors.amberLight} accent={colors.amber} />

          <path d="M480 368H960V90" fill="none" stroke={colors.teal} strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#platform-arrow-teal)" />
          <text x="760" y="382" fill={colors.teal} fontSize="11" fontWeight="700">health, usage, and cost</text>

          <path d="M355 30V10H960V90" fill="none" stroke={colors.teal} strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#platform-arrow-teal)" />
          <text x="700" y="22" fill={colors.teal} fontSize="11" fontWeight="700">journey and feedback</text>

          <Node x={950} y={30} width={200} height={60} lines={["Platform telemetry"]} fill={colors.tealLight} accent={colors.teal} />
          <path d="M950 60H690C680 60 680 40 680 32" fill="none" stroke={colors.teal} strokeWidth="2" markerEnd="url(#platform-arrow-teal)" />
          <text x="820" y="48" fill={colors.teal} fontSize="11" fontWeight="700">priorities and SLOs</text>

          <text x="30" y="393" fill={colors.muted} fontSize="12">Store durable desired state in versioned systems — not in the portal.</text>
        </svg>
      </div>
      <figcaption className="sr-only">Developers request capabilities through a portal that calls platform orchestration, composing templates, policy, and runtime into cloud control planes that produce running workloads; telemetry from workloads and the portal feeds platform telemetry, which sets priorities and SLOs back into orchestration.</figcaption>
    </figure>
  );
}
