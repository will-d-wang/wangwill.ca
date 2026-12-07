const colors = {
  ink: "#172b3a",
  muted: "#526777",
  blue: "#315c8c",
  blueLight: "#edf3fb",
  teal: "#0f766e",
  tealLight: "#e7f5f2",
  amber: "#a85d12",
  amberLight: "#fff4e5",
  rose: "#a43e51",
  roseLight: "#fff0f1",
  slate: "#64748b",
  slateLight: "#f1f5f9",
};

export function AIHierarchyLadder() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">From broad field to one capability</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">Each inner layer is a subset of the one around it. Rule-based systems are AI, but not machine learning.</p>
      </div>
      <div className="overflow-x-auto px-3 py-5 sm:px-5">
        <svg
          aria-labelledby="ai-ladder-title ai-ladder-description"
          className="mx-auto block h-auto min-w-[640px] max-w-full"
          role="img"
          viewBox="0 0 860 420"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="ai-ladder-title">Artificial intelligence contains machine learning, which contains deep learning, which contains large language models</title>
          <desc id="ai-ladder-description">
            Four nested rounded rectangles, each smaller than the last: artificial intelligence as the outermost layer, then machine learning, then deep learning, then large language models at the core. A separate box for rule-based systems sits inside AI but outside machine learning.
          </desc>

          <rect x="30" y="30" width="800" height="360" rx="26" fill={colors.blueLight} stroke={colors.blue} strokeWidth="1.5" />
          <text x="54" y="64" fill={colors.blue} fontSize="17" fontWeight="700">Artificial intelligence — the broad field</text>

          <rect x="440" y="80" width="360" height="50" rx="10" fill={colors.slateLight} stroke={colors.slate} strokeWidth="1.25" />
          <text x="460" y="100" fill={colors.ink} fontSize="13" fontWeight="700">Rule-based systems</text>
          <text x="460" y="118" fill={colors.muted} fontSize="12">Explicit if/then logic, not learned</text>

          <rect x="90" y="150" width="620" height="210" rx="22" fill={colors.tealLight} stroke={colors.teal} strokeWidth="1.5" />
          <text x="114" y="184" fill={colors.teal} fontSize="16" fontWeight="700">Machine learning — learns patterns from data</text>

          <rect x="150" y="210" width="440" height="130" rx="18" fill={colors.amberLight} stroke={colors.amber} strokeWidth="1.5" />
          <text x="174" y="244" fill={colors.amber} fontSize="15" fontWeight="700">Deep learning — neural networks, many layers</text>

          <rect x="210" y="270" width="320" height="55" rx="14" fill={colors.roseLight} stroke={colors.rose} strokeWidth="1.5" />
          <text x="234" y="303" fill={colors.rose} fontSize="14" fontWeight="700">Large language models — next-token prediction</text>

          <text x="54" y="375" fill={colors.muted} fontSize="12">Every LLM is deep learning; every deep learning model here is ML; not every AI system is ML.</text>
        </svg>
      </div>
      <figcaption className="sr-only">Artificial intelligence contains rule-based systems and machine learning; machine learning contains deep learning; deep learning contains large language models.</figcaption>
    </figure>
  );
}
