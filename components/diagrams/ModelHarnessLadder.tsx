const colors = {
  ink: "#172b3a",
  muted: "#526777",
  line: "#a8bac2",
  blue: "#315c8c",
  blueLight: "#edf3fb",
  amber: "#a85d12",
  amberLight: "#fff4e5",
  rose: "#a43e51",
  roseLight: "#fff0f1",
};

export function ModelHarnessLadder() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-rose-700 dark:text-rose-300">Same model, different harness</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">The model never changes; the surrounding harness decides what it can do.</p>
      </div>
      <div className="overflow-x-auto px-3 py-5 sm:px-5">
        <svg
          aria-labelledby="harness-ladder-title harness-ladder-description"
          className="mx-auto block h-auto min-w-[680px] max-w-full"
          role="img"
          viewBox="0 0 900 480"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="harness-ladder-title">A model with a thin harness becomes an AI coding assistant; the same model with a full harness becomes a coding agent</title>
          <desc id="harness-ladder-description">
            Three nested rounded rectangles. The innermost is the model alone, which only predicts the next token. Around it, a thin harness turns it into an AI coding assistant giving inline suggestions. Around that, a full harness turns it into a coding agent with tools, a decide-and-act loop, and multi-step results.
          </desc>
          <defs>
            <marker id="harness-arrow-blue" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.blue} />
            </marker>
          </defs>

          <rect x="30" y="30" width="840" height="420" rx="26" fill={colors.roseLight} stroke={colors.rose} strokeWidth="1.5" />
          <text x="54" y="64" fill={colors.rose} fontSize="17" fontWeight="700">+ a full harness = coding agent</text>

          <rect x="90" y="120" width="680" height="270" rx="22" fill={colors.amberLight} stroke={colors.amber} strokeWidth="1.5" />
          <text x="114" y="150" fill={colors.amber} fontSize="16" fontWeight="700">+ a thin harness = AI coding assistant</text>

          <rect x="150" y="210" width="380" height="120" rx="18" fill={colors.blueLight} stroke={colors.blue} strokeWidth="1.5" />
          <text x="174" y="242" fill={colors.blue} fontSize="15" fontWeight="700">Model (the LLM alone)</text>
          <text x="174" y="264" fill={colors.muted} fontSize="12">Predicts the next token.</text>
          <text x="174" y="282" fill={colors.muted} fontSize="12">No files, memory, or actions by itself.</text>

          <rect x="560" y="235" width="190" height="70" rx="10" fill="#fffdf7" stroke={colors.amber} strokeWidth="1.25" />
          <text x="578" y="258" fill={colors.ink} fontSize="12.5" fontWeight="700">Inline suggestions</text>
          <text x="578" y="274" fill={colors.muted} fontSize="11.5">in your editor as you type</text>
          <path d="M530 248 556 262" stroke={colors.blue} strokeWidth="2" markerEnd="url(#harness-arrow-blue)" />

          <path d="M340 330 190 398" stroke={colors.blue} strokeWidth="2" markerEnd="url(#harness-arrow-blue)" />

          <rect x="60" y="400" width="230" height="46" rx="10" fill="#fff9f2" stroke={colors.rose} strokeWidth="1.25" />
          <text x="76" y="428" fill={colors.ink} fontSize="12.5" fontWeight="700">Tools: read/edit files, run commands</text>
          <path d="M290 423H318" stroke={colors.line} strokeWidth="2" markerEnd="url(#harness-arrow-blue)" />

          <rect x="320" y="400" width="230" height="46" rx="10" fill="#fff9f2" stroke={colors.rose} strokeWidth="1.25" />
          <text x="336" y="428" fill={colors.ink} fontSize="12.5" fontWeight="700">Loop: observe, decide, act</text>
          <path d="M550 423H578" stroke={colors.line} strokeWidth="2" markerEnd="url(#harness-arrow-blue)" />

          <rect x="580" y="400" width="250" height="46" rx="10" fill="#fff9f2" stroke={colors.rose} strokeWidth="1.25" />
          <text x="596" y="428" fill={colors.ink} fontSize="12.5" fontWeight="700">Multi-file change, tests run</text>
        </svg>
      </div>
      <figcaption className="sr-only">The same model, wrapped in a thin harness, becomes an AI coding assistant giving inline suggestions; wrapped in a full harness with tools and a decide-act loop, it becomes a coding agent.</figcaption>
    </figure>
  );
}
