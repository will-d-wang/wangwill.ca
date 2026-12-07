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

function Node({
  x,
  y,
  width,
  title,
  fill,
  accent,
}: {
  x: number;
  y: number;
  width: number;
  title: string;
  fill: string;
  accent: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={width} height="70" rx="16" fill={fill} stroke={accent} strokeWidth="1.25" />
      <text x={x + width / 2} y={y + 42} fill={colors.ink} fontSize="13" fontWeight="700" textAnchor="middle">
        {title}
      </text>
    </g>
  );
}

function Decision({ x, y, width, lines }: { x: number; y: number; width: number; lines: string[] }) {
  return (
    <g>
      <rect x={x} y={y} width={width} height="70" rx="16" fill={colors.amberLight} stroke={colors.amber} strokeWidth="1.5" strokeDasharray="5 5" />
      {lines.map((line, i) => (
        <text key={line} x={x + width / 2} y={y + 30 + i * 17} fill={colors.ink} fontSize="12.5" fontWeight="700" textAnchor="middle">
          {line}
        </text>
      ))}
    </g>
  );
}

export function AgentArchEventTriggered() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">Event-triggered agent</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">An event starts a bounded run, which persists its outcome and may enqueue a follow-up event.</p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="agent-arch-event-title agent-arch-event-description"
          className="mx-auto block h-auto min-w-[760px] max-w-full"
          role="img"
          viewBox="0 0 1040 380"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="agent-arch-event-title">Event-triggered agent run</title>
          <desc id="agent-arch-event-description">
            An event source enqueues an event. An agent handles the event and persists the outcome. A decision checks whether a follow-up is needed: yes within limit loops back to the queue, no finishes, and hitting a limit or error sends the event to a dead letter or human review queue.
          </desc>
          <defs>
            <marker id="event-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="event-arrow-teal" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.teal} />
            </marker>
            <marker id="event-arrow-rose" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.rose} />
            </marker>
          </defs>

          <Node x={30} y={40} width={150} title="Event source" fill={colors.blueLight} accent={colors.blue} />
          <path d="M180 75H208" stroke={colors.line} strokeWidth="2" markerEnd="url(#event-arrow)" />

          <Node x={210} y={40} width={130} title="Queue" fill={colors.blueLight} accent={colors.blue} />
          <path d="M340 75H368" stroke={colors.line} strokeWidth="2" markerEnd="url(#event-arrow)" />

          <Node x={370} y={40} width={190} title="Agent handles event" fill={colors.tealLight} accent={colors.teal} />
          <path d="M560 75H588" stroke={colors.line} strokeWidth="2" markerEnd="url(#event-arrow)" />

          <Node x={590} y={40} width={170} title="Persist outcome" fill={colors.tealLight} accent={colors.teal} />
          <path d="M675 110V148" stroke={colors.line} strokeWidth="2" markerEnd="url(#event-arrow)" />

          <Decision x={590} y={150} width={170} lines={["Follow-up", "needed?"]} />

          <path d="M590 175H275C275 175 275 95 275 92" fill="none" stroke={colors.teal} strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#event-arrow-teal)" />
          <text x="300" y="130" fill={colors.teal} fontSize="11.5" fontWeight="700">Yes, within limit</text>

          <path d="M760 185H818" stroke={colors.line} strokeWidth="2" markerEnd="url(#event-arrow)" />
          <text x="770" y="170" fill={colors.muted} fontSize="12" fontWeight="700">No</text>
          <Node x={820} y={150} width={180} title="Finish" fill={colors.blueLight} accent={colors.blue} />

          <path d="M675 220V258" stroke={colors.rose} strokeWidth="2" markerEnd="url(#event-arrow-rose)" />
          <text x="685" y="245" fill={colors.rose} fontSize="11.5" fontWeight="700">Limit or error</text>
          <Node x={560} y={260} width={240} title="Dead letter or human review" fill={colors.roseLight} accent={colors.rose} />

          <text x="30" y="350" fill={colors.muted} fontSize="12">Idempotency keys and retry limits prevent duplicate work and endless event chains.</text>
        </svg>
      </div>
      <figcaption className="sr-only">An event is queued, handled by an agent, and its outcome persisted; depending on whether a follow-up is needed, the run requeues, finishes, or escalates to dead letter or human review.</figcaption>
    </figure>
  );
}
