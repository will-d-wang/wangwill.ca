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

type StageDef = { id: string; label: string; y: number };

const stages: StageDef[] = [
  { id: "D", label: "Discover and define", y: 20 },
  { id: "A", label: "Architecture and design", y: 92 },
  { id: "I", label: "Implement", y: 164 },
  { id: "P", label: "Pull request review", y: 236 },
  { id: "C", label: "CI and security checks", y: 308 },
  { id: "R", label: "Release", y: 380 },
  { id: "O", label: "Operate and learn", y: 452 },
];

const aiLabels: { label: string; targetY: number }[] = [
  { label: "research, clarify", targetY: 48 },
  { label: "compare options", targetY: 120 },
  { label: "draft, edit, explain", targetY: 192 },
  { label: "summarize, inspect diff", targetY: 264 },
  { label: "diagnose failures", targetY: 336 },
  { label: "release notes, checklists", targetY: 408 },
  { label: "triage, correlate signals", targetY: 480 },
];

const BOX_X = 40;
const BOX_W = 280;
const BOX_H = 56;
const AI_X = 560;
const AI_Y = 264;
const AI_W = 170;
const AI_H = 60;

export function SdlcLifecyclePlacement() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">Where AI fits in the lifecycle</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">AI assistance attaches to every stage differently; incidents and telemetry feed back into discovery.</p>
      </div>
      <div className="overflow-x-auto px-3 py-5 sm:px-5">
        <svg
          aria-labelledby="sdlc-lifecycle-title sdlc-lifecycle-description"
          className="mx-auto block h-auto min-w-[720px] max-w-full"
          role="img"
          viewBox="0 0 800 560"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="sdlc-lifecycle-title">AI assistance placed across the software delivery lifecycle</title>
          <desc id="sdlc-lifecycle-description">
            Seven lifecycle stages run in order: discover and define, architecture and design, implement, pull request
            review, CI and security checks, release, and operate and learn. Operate and learn feeds incidents and
            telemetry back to discover and define. A separate AI assistance node connects to each stage with a
            different kind of help: research and clarify for discovery, compare options for design, draft/edit/explain
            for implementation, summarize and inspect the diff for review, diagnose failures for CI, release notes and
            checklists for release, and triage and correlate signals for operations.
          </desc>
          <defs>
            <marker id="sdlc-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="sdlc-arrow-rose" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.rose} />
            </marker>
            <marker id="sdlc-arrow-amber" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.amber} />
            </marker>
          </defs>

          {stages.map((s, i) => (
            <g key={s.id}>
              <rect x={BOX_X} y={s.y} width={BOX_W} height={BOX_H} rx="12" fill={colors.blueLight} stroke={colors.blue} strokeOpacity=".4" />
              <text x={BOX_X + 16} y={s.y + 24} fill={colors.muted} fontSize="10.5" fontWeight="700" letterSpacing="1">{i + 1}</text>
              <text x={BOX_X + 34} y={s.y + 34} fill={colors.ink} fontSize="13.5" fontWeight="700">{s.label}</text>
              {i < stages.length - 1 && (
                <path d={`M${BOX_X + BOX_W / 2} ${s.y + BOX_H} V${stages[i + 1].y}`} stroke={colors.line} strokeWidth="2" markerEnd="url(#sdlc-arrow)" />
              )}
            </g>
          ))}

          <path
            d={`M${BOX_X} ${stages[6].y + BOX_H / 2} C -10 ${stages[6].y + BOX_H / 2} -10 ${stages[0].y + BOX_H / 2} ${BOX_X} ${stages[0].y + BOX_H / 2}`}
            fill="none"
            stroke={colors.rose}
            strokeWidth="2"
            strokeDasharray="5 5"
            markerEnd="url(#sdlc-arrow-rose)"
          />
          <text x="4" y={(stages[0].y + stages[6].y) / 2 + 10} fill={colors.rose} fontSize="10.5" fontWeight="700" transform={`rotate(-90 4 ${(stages[0].y + stages[6].y) / 2 + 10})`}>incidents, telemetry</text>

          <rect x={AI_X} y={AI_Y} width={AI_W} height={AI_H} rx="14" fill={colors.amberLight} stroke={colors.amber} strokeWidth="1.5" />
          <text x={AI_X + 20} y={AI_Y + 26} fill={colors.amber} fontSize="14" fontWeight="700">AI</text>
          <text x={AI_X + 20} y={AI_Y + 44} fill={colors.amber} fontSize="14" fontWeight="700">assistance</text>

          {aiLabels.map((a, i) => {
            const startY = AI_Y + AI_H / 2;
            const midX = 430 + (i % 2) * 14;
            return (
              <g key={a.label}>
                <path
                  d={`M${AI_X} ${startY} C ${AI_X - 70} ${startY} ${BOX_X + BOX_W + 70} ${a.targetY} ${BOX_X + BOX_W} ${a.targetY}`}
                  fill="none"
                  stroke={colors.amber}
                  strokeOpacity=".6"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  markerEnd="url(#sdlc-arrow-amber)"
                />
                <text x={midX} y={a.targetY - 4} fill={colors.amber} fontSize="10.5">{a.label}</text>
              </g>
            );
          })}

          <text x="40" y="540" fill={colors.muted} fontSize="12">The accountable engineer still owns requirements, risk decisions, and the change that ships.</text>
        </svg>
      </div>
      <figcaption className="sr-only">
        AI assistance connects to all seven stages of the software delivery lifecycle (discover, design, implement,
        review, CI, release, operate) with a different kind of help at each stage, while the lifecycle itself runs in
        order with a feedback loop from operations back to discovery.
      </figcaption>
    </figure>
  );
}
