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
      <text x={x + width / 2} y={y + 42} fill={colors.ink} fontSize="13.5" fontWeight="700" textAnchor="middle">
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

export function AgentArchSearchRetrieval() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">Search and retrieval agent</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">The agent searches, examines evidence, and refines its query until it has enough to answer.</p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="agent-arch-search-title agent-arch-search-description"
          className="mx-auto block h-auto min-w-[760px] max-w-full"
          role="img"
          viewBox="0 0 1000 320"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="agent-arch-search-title">Search and retrieval agent loop</title>
          <desc id="agent-arch-search-description">
            A question leads to planning a search, searching sources, and examining evidence. A decision checks whether there is enough evidence: if not, the loop returns to planning the search; if so, the agent answers with sources.
          </desc>
          <defs>
            <marker id="search-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="search-arrow-teal" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.teal} />
            </marker>
            <marker id="search-arrow-rose" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.rose} />
            </marker>
          </defs>

          <Node x={30} y={40} width={140} title="Question" fill={colors.blueLight} accent={colors.blue} />
          <path d="M170 75H198" stroke={colors.line} strokeWidth="2" markerEnd="url(#search-arrow)" />

          <Node x={200} y={40} width={150} title="Plan search" fill={colors.tealLight} accent={colors.teal} />
          <path d="M350 75H378" stroke={colors.line} strokeWidth="2" markerEnd="url(#search-arrow)" />

          <Node x={380} y={40} width={150} title="Search sources" fill={colors.tealLight} accent={colors.teal} />
          <path d="M530 75H558" stroke={colors.line} strokeWidth="2" markerEnd="url(#search-arrow)" />

          <Node x={560} y={40} width={160} title="Examine evidence" fill={colors.tealLight} accent={colors.teal} />
          <path d="M640 110V148" stroke={colors.line} strokeWidth="2" markerEnd="url(#search-arrow)" />

          <Decision x={560} y={150} width={160} lines={["Enough", "evidence?"]} />

          <path d="M560 185H410C380 185 380 110 380 110" fill="none" stroke={colors.rose} strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#search-arrow-rose)" />
          <text x="420" y="205" fill={colors.rose} fontSize="12" fontWeight="700">No — refine and search again</text>

          <path d="M720 185H790" stroke={colors.teal} strokeWidth="2" markerEnd="url(#search-arrow-teal)" />
          <text x="725" y="170" fill={colors.teal} fontSize="12" fontWeight="700">Yes</text>

          <Node x={790} y={150} width={180} title="Answer with sources" fill={colors.roseLight} accent={colors.rose} />

          <text x="30" y="270" fill={colors.muted} fontSize="12">Apply access controls during retrieval, and keep source references so the answer can be checked.</text>
        </svg>
      </div>
      <figcaption className="sr-only">A question drives a loop of planning a search, searching sources, and examining evidence, repeating until a decision finds enough evidence to answer with sources.</figcaption>
    </figure>
  );
}
