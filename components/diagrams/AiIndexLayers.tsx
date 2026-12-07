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

type Layer = { title: string; detail: string; fill: string; accent: string };

const layers: Layer[] = [
  { title: "Foundations", detail: "What AI, ML, and LLMs are; how models compare", fill: colors.blueLight, accent: colors.blue },
  { title: "Agent Concepts", detail: "Prompts, harnesses, loops, and architecture patterns", fill: colors.tealLight, accent: colors.teal },
  { title: "Coding Agents", detail: "Claude Code and Codex, concretely", fill: colors.amberLight, accent: colors.amber },
  { title: "Applied Practice", detail: "SDLC integration, always-on automation, a real system study", fill: colors.roseLight, accent: colors.rose },
];

export function AiIndexLayers() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">Four layers, first principles to practice</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">Each section builds on the one before it, so a new reader and an in-depth reader can both find their level.</p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="ai-index-layers-title ai-index-layers-description"
          className="mx-auto block h-auto min-w-[560px] max-w-full"
          role="img"
          viewBox="0 0 720 420"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="ai-index-layers-title">Four layers of the AI for Engineering section, from foundations to applied practice</title>
          <desc id="ai-index-layers-description">
            Foundations (what AI, ML, and LLMs are, and how models compare) leads to Agent Concepts (prompts,
            harnesses, loops, and architecture patterns), which leads to Coding Agents (Claude Code and Codex,
            concretely), which leads to Applied Practice (SDLC integration, always-on automation, and a real system
            study).
          </desc>
          <defs>
            <marker id="layers-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
          </defs>

          {layers.map((layer, i) => {
            const y = 20 + i * 95;
            return (
              <g key={layer.title}>
                <rect x={60} y={y} width={600} height={70} rx="16" fill={layer.fill} stroke={layer.accent} strokeWidth="1.5" />
                <text x={88} y={y + 30} fill={layer.accent} fontSize="16" fontWeight="700">{layer.title}</text>
                <text x={88} y={y + 52} fill={colors.muted} fontSize="12.5">{layer.detail}</text>
                {i < layers.length - 1 && (
                  <path d={`M360 ${y + 70}V${y + 95}`} stroke={colors.line} strokeWidth="2" markerEnd="url(#layers-arrow)" />
                )}
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="sr-only">
        The AI for Engineering section runs Foundations into Agent Concepts into Coding Agents into Applied Practice,
        each layer building on the one before it.
      </figcaption>
    </figure>
  );
}
