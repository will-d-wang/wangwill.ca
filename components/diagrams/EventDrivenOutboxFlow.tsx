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
  slate: "#64748b",
  slateLight: "#f1f5f9",
};

function Node({
  x,
  y,
  width,
  height,
  title,
  fill,
  accent,
  storage,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  title: string[];
  fill: string;
  accent: string;
  storage?: boolean;
}) {
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} rx="14" fill={fill} stroke={accent} strokeWidth="1.5" />
      {storage && (
        <>
          <line x1={x + 14} y1={y + 12} x2={x + width - 14} y2={y + 12} stroke={accent} strokeWidth="1.5" strokeOpacity=".5" />
          <line x1={x + 14} y1={y + 18} x2={x + width - 14} y2={y + 18} stroke={accent} strokeWidth="1.5" strokeOpacity=".5" />
        </>
      )}
      {title.map((line, i) => (
        <text
          key={line}
          x={x + width / 2}
          y={y + height / 2 - ((title.length - 1) * 15) / 2 + 5 + i * 15}
          textAnchor="middle"
          fill={colors.ink}
          fontSize="12.5"
          fontWeight="700"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

export function EventDrivenOutboxFlow() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">Flow and failure boundaries</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">A request becomes a durable outbox record, relayed to a broker, consumed idempotently, and observed end to end.</p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="eda-outbox-title eda-outbox-description"
          className="mx-auto block h-auto min-w-[920px] max-w-full"
          role="img"
          viewBox="0 0 1300 360"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="eda-outbox-title">Command through outbox relay, broker, consumer, and consumer database, with telemetry to operations</title>
          <desc id="eda-outbox-description">
            A command or user request reaches a service, which commits state and an outbox record together to the service database. An outbox relay or change-data-capture mechanism reads that database and publishes to a broker, queue, or workflow service. A consumer or worker reads from the broker and makes an idempotent state change to its own consumer database. The consumer or worker also emits telemetry, shown as a dashed line, to operations and SLOs.
          </desc>
          <defs>
            <marker id="eda-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="eda-arrow-blue" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.blue} />
            </marker>
            <marker id="eda-arrow-teal" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.teal} />
            </marker>
            <marker id="eda-arrow-amber" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.amber} />
            </marker>
          </defs>

          <Node x={20} y={60} width={150} height={70} title={["Command or", "user request"]} fill={colors.blueLight} accent={colors.blue} />
          <path d="M170 95H198" stroke={colors.line} strokeWidth="2" fill="none" markerEnd="url(#eda-arrow)" />

          <Node x={200} y={60} width={150} height={70} title={["Service and", "local transaction"]} fill={colors.blueLight} accent={colors.blue} />
          <path d="M350 95H378" stroke={colors.teal} strokeWidth="2" fill="none" markerEnd="url(#eda-arrow-teal)" />
          <text x="356" y="80" fill={colors.teal} fontSize="10.5" fontWeight="600">state +</text>
          <text x="356" y="118" fill={colors.teal} fontSize="10.5" fontWeight="600">outbox</text>

          <Node x={380} y={60} width={150} height={70} title={["Service database"]} fill={colors.slateLight} accent={colors.slate} storage />
          <path d="M530 95H558" stroke={colors.line} strokeWidth="2" fill="none" markerEnd="url(#eda-arrow)" />

          <Node x={560} y={60} width={150} height={70} title={["Outbox relay", "or CDC"]} fill={colors.tealLight} accent={colors.teal} />
          <path d="M710 95H738" stroke={colors.line} strokeWidth="2" fill="none" markerEnd="url(#eda-arrow)" />

          <Node x={740} y={60} width={170} height={70} title={["Broker, queue, or", "workflow service"]} fill={colors.amberLight} accent={colors.amber} />
          <path d="M910 95H938" stroke={colors.line} strokeWidth="2" fill="none" markerEnd="url(#eda-arrow)" />

          <Node x={940} y={60} width={150} height={70} title={["Consumer or worker"]} fill={colors.blueLight} accent={colors.blue} />
          <path d="M1090 95H1118" stroke={colors.teal} strokeWidth="2" fill="none" markerEnd="url(#eda-arrow-teal)" />
          <text x="1096" y="80" fill={colors.teal} fontSize="10" fontWeight="600">idempotent</text>
          <text x="1096" y="118" fill={colors.teal} fontSize="10" fontWeight="600">state change</text>

          <Node x={1120} y={60} width={160} height={70} title={["Consumer database"]} fill={colors.slateLight} accent={colors.slate} storage />

          {/* W -. telemetry .-> O */}
          <path d="M1015 130V250" stroke={colors.amber} strokeWidth="2" fill="none" strokeDasharray="5 5" markerEnd="url(#eda-arrow-amber)" />
          <text x="1025" y="195" fill={colors.amber} fontSize="11.5" fontWeight="600">telemetry</text>

          <Node x={900} y={252} width={230} height={70} title={["Operations and SLOs"]} fill={colors.roseLight} accent={colors.rose} />

          <text x="20" y="340" fill={colors.muted} fontSize="12">The database write and outbox publish must commit together; everything downstream must tolerate redelivery.</text>
        </svg>
      </div>
      <figcaption className="sr-only">
        A command reaches a service, which commits state and an outbox record together to the service database; an outbox relay or CDC mechanism publishes that to a broker, queue, or workflow service, which a consumer reads to make an idempotent change in its own database, while also emitting telemetry to operations and SLOs.
      </figcaption>
    </figure>
  );
}
