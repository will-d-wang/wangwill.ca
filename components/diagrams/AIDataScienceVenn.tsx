const colors = {
  ink: "#172b3a",
  muted: "#526777",
  blue: "#1f6fa8",
  blueLight: "#edf6fc",
};

export function AIDataScienceVenn() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">Where AI sits among data-driven fields</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">AIMA treats AI as inherently overlapping with data science and big data, not a clean hierarchy.</p>
      </div>
      <div className="overflow-x-auto px-3 py-5 sm:px-5">
        <svg
          aria-labelledby="ai-venn-title ai-venn-description"
          className="mx-auto block h-auto min-w-[640px] max-w-full"
          role="img"
          viewBox="0 0 860 480"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="ai-venn-title">AI within data science and big data, with machine learning, neural networks, and deep learning nested inside</title>
          <desc id="ai-venn-description">
            Two large circles, Data Science and Big Data, overlap each other and overlap a third region, Artificial Intelligence. Inside that AI circle sit three smaller concentric circles: Machine Learning, then Neural Networks, then Deep Neural Networks / Deep Learning at the core.
          </desc>
          <defs>
            <marker id="venn-arrow-blue" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.blue} />
            </marker>
            <marker id="venn-arrow-dark" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.ink} />
            </marker>
          </defs>

          <circle cx="230" cy="190" r="150" fill="none" stroke={colors.blue} strokeWidth="1.5" />
          <text x="78" y="150" fill={colors.blue} fontSize="16" fontWeight="700">Data Science</text>

          <circle cx="270" cy="340" r="140" fill="none" stroke={colors.blue} strokeWidth="1.5" />
          <text x="148" y="455" fill={colors.blue} fontSize="16" fontWeight="700">Big Data</text>

          <circle cx="450" cy="240" r="170" fill={colors.blueLight} stroke={colors.blue} strokeWidth="1.5" />
          <circle cx="450" cy="240" r="130" fill="#c7e9f7" stroke={colors.blue} strokeWidth="1.5" />
          <circle cx="450" cy="240" r="90" fill="#8ed2ef" stroke={colors.blue} strokeWidth="1.5" />
          <circle cx="450" cy="240" r="50" fill="#1f3b4d" stroke="#13232e" strokeWidth="1.5" />

          <path d="M597 155 615 105" stroke={colors.blue} strokeWidth="2" markerEnd="url(#venn-arrow-blue)" />
          <text x="622" y="110" fill={colors.blue} fontSize="16" fontWeight="700">Artificial Intelligence</text>

          <path d="M572 196 615 172" stroke={colors.blue} strokeWidth="2" markerEnd="url(#venn-arrow-blue)" />
          <text x="622" y="178" fill={colors.blue} fontSize="16" fontWeight="700">Machine Learning</text>

          <path d="M540 232 615 242" stroke={colors.blue} strokeWidth="2" markerEnd="url(#venn-arrow-blue)" />
          <text x="622" y="248" fill={colors.blue} fontSize="16" fontWeight="700">Neural Networks</text>

          <path d="M450 240 615 335" stroke={colors.ink} strokeWidth="2" markerEnd="url(#venn-arrow-dark)" />
          <text x="622" y="325" fill={colors.ink} fontSize="16" fontWeight="700">Deep Neural Networks /</text>
          <text x="622" y="347" fill={colors.ink} fontSize="16" fontWeight="700">Deep Learning</text>

          <text x="40" y="465" fill={colors.muted} fontSize="12">Nesting shows containment (every DL model is an NN; every NN here is ML); the overlap shows AI draws on the same data and tooling as data science and big data work.</text>
        </svg>
      </div>
      <figcaption className="sr-only">Artificial intelligence overlaps data science and big data, and contains machine learning, neural networks, and deep learning as successively narrower, nested specializations.</figcaption>
    </figure>
  );
}
