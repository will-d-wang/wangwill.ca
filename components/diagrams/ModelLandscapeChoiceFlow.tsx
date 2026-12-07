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

function Diamond({ cx, cy, w, h, lines, accent }: { cx: number; cy: number; w: number; h: number; lines: string[]; accent: string }) {
  const points = `${cx},${cy - h / 2} ${cx + w / 2},${cy} ${cx},${cy + h / 2} ${cx - w / 2},${cy}`;
  return (
    <g>
      <polygon points={points} fill="#ffffff" stroke={accent} strokeWidth="1.5" />
      {lines.map((line, i) => (
        <text key={line} x={cx} y={cy - ((lines.length - 1) * 7.5) + i * 15 + 4} textAnchor="middle" fill={colors.ink} fontSize="11.5" fontWeight="700">{line}</text>
      ))}
    </g>
  );
}

function Box({ x, y, w, h, lines, fill, accent }: { x: number; y: number; w: number; h: number; lines: string[]; fill: string; accent: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="12" fill={fill} stroke={accent} strokeWidth="1.25" />
      {lines.map((line, i) => (
        <text key={line} x={x + w / 2} y={y + h / 2 - ((lines.length - 1) * 7.5) + i * 15 + 4} textAnchor="middle" fill={colors.ink} fontSize="12" fontWeight="700">{line}</text>
      ))}
    </g>
  );
}

export function ModelLandscapeChoiceFlow() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-rose-700 dark:text-rose-300">A practical way to choose a model tier</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">Let task uncertainty and stakes decide the tier, then confirm current limits before committing.</p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="model-choice-title model-choice-description"
          className="mx-auto block h-auto min-w-[680px] max-w-full"
          role="img"
          viewBox="0 0 860 460"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="model-choice-title">Decision flow for choosing a model tier based on task risk</title>
          <desc id="model-choice-description">
            First question: is the task well-specified and low-risk? If yes, use the fast/cheap tier. If no, a second
            question asks whether it needs multi-step reasoning or involves high stakes such as security,
            architecture, or a hard bug. If yes, use the flagship/reasoning tier. If unsure, run a small evaluation on
            real repository tasks first. All three paths converge on confirming the current context window, pricing,
            and tool-use support.
          </desc>
          <defs>
            <marker id="choice-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
          </defs>

          <Diamond cx={200} cy={70} w={260} h={100} lines={["Is the task well-specified", "and low-risk?"]} accent={colors.rose} />

          <path d="M200 120V190" stroke={colors.line} strokeWidth="0" />
          <path d="M160 100 L60 190" stroke={colors.teal} strokeWidth="2" markerEnd="url(#choice-arrow)" />
          <text x="70" y="150" fill={colors.teal} fontSize="11.5" fontWeight="700">Yes</text>
          <Box x={20} y={190} w={200} h={56} lines={["Use the fast / cheap tier"]} fill={colors.tealLight} accent={colors.teal} />

          <path d="M280 110 L520 190" stroke={colors.amber} strokeWidth="2" markerEnd="url(#choice-arrow)" />
          <text x="430" y="150" fill={colors.amber} fontSize="11.5" fontWeight="700">No</text>

          <Diamond cx={590} cy={230} w={300} h={110} lines={["Multi-step reasoning or high", "stakes (security, architecture,", "hard bug)?"]} accent={colors.rose} />

          <path d="M590 285V330" stroke={colors.line} strokeWidth="0" />
          <path d="M520 265 L420 330" stroke={colors.amber} strokeWidth="2" markerEnd="url(#choice-arrow)" />
          <text x="430" y="310" fill={colors.amber} fontSize="11.5" fontWeight="700">Yes</text>
          <Box x={260} y={330} w={240} h={56} lines={["Use the flagship / reasoning tier"]} fill={colors.amberLight} accent={colors.amber} />

          <path d="M660 265 L760 330" stroke={colors.blue} strokeWidth="2" markerEnd="url(#choice-arrow)" />
          <text x="740" y="310" fill={colors.blue} fontSize="11.5" fontWeight="700">Unsure</text>
          <Box x={600} y={330} w={240} h={56} lines={["Run a small evaluation on", "real repo tasks first"]} fill={colors.blueLight} accent={colors.blue} />

          <path d="M120 246V330" stroke={colors.teal} strokeWidth="0" />
          <path d="M120 246 C120 400 400 420 480 420" fill="none" stroke={colors.teal} strokeWidth="2" markerEnd="url(#choice-arrow)" />
          <path d="M380 386 C380 420 420 420 480 420" fill="none" stroke={colors.amber} strokeWidth="2" markerEnd="url(#choice-arrow)" />
          <path d="M720 386 C720 420 600 420 580 420" fill="none" stroke={colors.blue} strokeWidth="2" markerEnd="url(#choice-arrow)" />

          <Box x={480} y={396} w={200} h={56} lines={["Confirm current context window,", "pricing, and tool-use support"]} fill={colors.roseLight} accent={colors.rose} />

          <text x="340" y="30" fill={colors.muted} fontSize="12">State uncertainty and consequences first, then confirm limits before committing a workflow.</text>
        </svg>
      </div>
      <figcaption className="sr-only">
        Choose the fast tier for well-specified, low-risk tasks; choose the flagship or reasoning tier for multi-step
        or high-stakes tasks; run a small evaluation first when unsure; then confirm current context window,
        pricing, and tool-use support before committing.
      </figcaption>
    </figure>
  );
}
