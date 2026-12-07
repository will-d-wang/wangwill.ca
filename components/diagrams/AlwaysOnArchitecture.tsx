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

function Box({ x, y, w, h, lines, fill, accent, fontSize = 12 }: { x: number; y: number; w: number; h: number; lines: string[]; fill: string; accent: string; fontSize?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" fill={fill} stroke={accent} strokeWidth="1.25" />
      {lines.map((line, i) => (
        <text key={line} x={x + w / 2} y={y + h / 2 - ((lines.length - 1) * (fontSize + 2.5)) / 2 + i * (fontSize + 2.5) + fontSize / 2.5} textAnchor="middle" fill={colors.ink} fontSize={fontSize} fontWeight="700">{line}</text>
      ))}
    </g>
  );
}

export function AlwaysOnArchitecture() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">Always-on agent reference architecture</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">Triggers, durable state, and bounded task execution stay separate so failures don't lose or repeat work.</p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="always-on-title always-on-description"
          className="mx-auto block h-auto min-w-[900px] max-w-full"
          role="img"
          viewBox="0 0 1180 500"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="always-on-title">Reference architecture for always-on agents</title>
          <desc id="always-on-description">
            A schedule, a webhook or API event, and a monitoring signal all feed a trigger adapter, which writes to a
            durable queue. An orchestrator reads the queue and applies guardrails and task policy, starting a
            short-lived agent run. The agent run uses scoped tools and systems, exchanging calls and observations,
            and produces a result or proposed change. That result goes to validation and approval: approved or
            informational results go to deliver and record, while results needing a decision go to human escalation,
            which also feeds deliver and record. Deliver and record writes back to the durable queue and emits logs,
            metrics, and traces to operations and audit.
          </desc>
          <defs>
            <marker id="ao-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="ao-arrow-teal" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.teal} />
            </marker>
            <marker id="ao-arrow-amber" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.amber} />
            </marker>
            <marker id="ao-arrow-rose2" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.rose} />
            </marker>
          </defs>

          <Box x={20} y={20} w={150} h={46} lines={["Schedule"]} fill={colors.blueLight} accent={colors.blue} />
          <Box x={20} y={82} w={150} h={46} lines={["Webhook or API event"]} fill={colors.blueLight} accent={colors.blue} />
          <Box x={20} y={144} w={150} h={46} lines={["Monitoring signal"]} fill={colors.blueLight} accent={colors.blue} />

          <path d="M170 43 L218 90" stroke={colors.line} strokeWidth="2" markerEnd="url(#ao-arrow)" />
          <path d="M170 105H218" stroke={colors.line} strokeWidth="2" markerEnd="url(#ao-arrow)" />
          <path d="M170 167 L218 120" stroke={colors.line} strokeWidth="2" markerEnd="url(#ao-arrow)" />

          <Box x={220} y={82} w={140} h={46} lines={["Trigger adapter"]} fill={colors.tealLight} accent={colors.teal} />
          <path d="M360 105H408" stroke={colors.line} strokeWidth="2" markerEnd="url(#ao-arrow)" />

          <Box x={410} y={78} w={150} h={54} lines={["Durable queue"]} fill={colors.slateLight} accent={colors.slate} />
          <path d="M560 105H608" stroke={colors.line} strokeWidth="2" markerEnd="url(#ao-arrow)" />

          <Box x={610} y={82} w={150} h={46} lines={["Orchestrator"]} fill={colors.blueLight} accent={colors.blue} />
          <path d="M760 105H808" stroke={colors.line} strokeWidth="2" markerEnd="url(#ao-arrow)" />

          <Box x={810} y={82} w={180} h={46} lines={["Guardrails and task policy"]} fill={colors.amberLight} accent={colors.amber} />
          <path d="M900 128V176" stroke={colors.line} strokeWidth="2" markerEnd="url(#ao-arrow)" />

          <Box x={800} y={178} w={200} h={46} lines={["Short-lived agent run"]} fill={colors.roseLight} accent={colors.rose} />

          <path d="M800 201H700" stroke={colors.line} strokeWidth="2" markerEnd="url(#ao-arrow)" />
          <path d="M700 224H800" stroke={colors.line} strokeWidth="2" markerEnd="url(#ao-arrow)" />
          <Box x={560} y={178} w={140} h={46} lines={["Scoped tools", "and systems"]} fill={colors.blueLight} accent={colors.blue} fontSize={11} />

          <path d="M900 224V272" stroke={colors.line} strokeWidth="2" markerEnd="url(#ao-arrow)" />
          <Box x={800} y={274} w={200} h={46} lines={["Result or proposed change"]} fill={colors.blueLight} accent={colors.blue} />
          <path d="M900 320V368" stroke={colors.line} strokeWidth="2" markerEnd="url(#ao-arrow)" />

          <Box x={800} y={370} w={200} h={46} lines={["Validation and approval"]} fill={colors.amberLight} accent={colors.amber} />

          <path d="M800 393H560" stroke={colors.teal} strokeWidth="2" markerEnd="url(#ao-arrow-teal)" />
          <text x="660" y="384" fill={colors.teal} fontSize="11" fontWeight="700">Approved / informational</text>
          <Box x={400} y={370} w={160} h={46} lines={["Deliver and record"]} fill={colors.tealLight} accent={colors.teal} />

          <path d="M1000 393H1050C1050 393 1050 300 1050 300" fill="none" stroke={colors.amber} strokeWidth="2" markerEnd="url(#ao-arrow-amber)" />
          <text x="1055" y="350" fill={colors.amber} fontSize="11" fontWeight="700" transform="rotate(90 1055 350)">Needs decision</text>
          <Box x={960} y={200} w={190} h={46} lines={["Human escalation"]} fill={colors.roseLight} accent={colors.rose} />
          <path d="M1000 246V370" stroke={colors.rose} strokeWidth="2" markerEnd="url(#ao-arrow-rose2)" />

          <path d="M400 393C320 393 320 110 408 105" fill="none" stroke={colors.teal} strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#ao-arrow-teal)" />

          <path d="M480 416V440H880V428" fill="none" stroke={colors.line} strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#ao-arrow)" />
          <text x="560" y="412" fill={colors.muted} fontSize="11.5">logs, metrics, traces</text>
          <Box x={880} y={408} w={220} h={34} lines={["Operations and audit"]} fill={colors.slateLight} accent={colors.slate} fontSize={11.5} />

          <text x="20" y="476" fill={colors.muted} fontSize="12">Trigger handling, task execution, and delivery stay separate responsibilities.</text>
        </svg>
      </div>
      <figcaption className="sr-only">
        Schedules, webhook or API events, and monitoring signals feed a trigger adapter into a durable queue; an
        orchestrator applies guardrails and starts a short-lived agent run against scoped tools; the result passes
        through validation and approval to either deliver-and-record or human escalation, which both feed delivery,
        write back to the queue, and emit logs, metrics, and traces to operations and audit.
      </figcaption>
    </figure>
  );
}
