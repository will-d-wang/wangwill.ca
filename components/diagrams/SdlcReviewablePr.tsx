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

function Box({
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
      <rect x={x} y={y} width={width} height="70" rx="12" fill={fill} stroke={accent} strokeWidth="1.25" />
      <text x={x + width / 2} y={y + 40} textAnchor="middle" fill={colors.ink} fontSize="13.5" fontWeight="700">{title}</text>
    </g>
  );
}

export function SdlcReviewablePr() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">A reviewable AI-supported pull request</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">Automated checks and human review stay authoritative gates before merge.</p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="sdlc-pr-title sdlc-pr-description"
          className="mx-auto block h-auto min-w-[760px] max-w-full"
          role="img"
          viewBox="0 0 1000 400"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="sdlc-pr-title">Flow of a reviewable AI-supported pull request from task to merge</title>
          <desc id="sdlc-pr-description">
            Task and acceptance criteria flow to the engineer and coding agent, producing a diff, which goes through
            automated checks. On pass, it reaches human review; on fail, it goes to fix and rerun, which loops back to
            automated checks. From human review, a request for changes goes back to the engineer and coding agent,
            while approval goes forward to merge by an authorized owner.
          </desc>
          <defs>
            <marker id="pr-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="pr-arrow-teal" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.teal} />
            </marker>
            <marker id="pr-arrow-rose" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.rose} />
            </marker>
            <marker id="pr-arrow-amber" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.amber} />
            </marker>
          </defs>

          <Box x={20} y={70} width={150} title="Task and acceptance criteria" fill={colors.blueLight} accent={colors.blue} />
          <path d="M170 105H198" stroke={colors.line} strokeWidth="2" markerEnd="url(#pr-arrow)" />

          <Box x={200} y={70} width={170} title="Engineer and coding agent" fill={colors.tealLight} accent={colors.teal} />
          <path d="M370 105H398" stroke={colors.line} strokeWidth="2" markerEnd="url(#pr-arrow)" />

          <Box x={400} y={70} width={100} title="Diff" fill={colors.blueLight} accent={colors.blue} />
          <path d="M500 105H528" stroke={colors.line} strokeWidth="2" markerEnd="url(#pr-arrow)" />

          <Box x={530} y={70} width={160} title="Automated checks" fill={colors.tealLight} accent={colors.teal} />

          <path d="M690 90H780" stroke={colors.teal} strokeWidth="2" markerEnd="url(#pr-arrow-teal)" />
          <text x="705" y="83" fill={colors.teal} fontSize="11.5" fontWeight="700">Pass</text>

          <path d="M610 140V230" stroke={colors.rose} strokeWidth="2" markerEnd="url(#pr-arrow-rose)" />
          <text x="618" y="190" fill={colors.rose} fontSize="11.5" fontWeight="700">Fail</text>

          <Box x={530} y={230} width={160} title="Fix and rerun" fill={colors.roseLight} accent={colors.rose} />
          <path d="M690 265H740C740 265 740 105 712 105" fill="none" stroke={colors.rose} strokeWidth="2" markerEnd="url(#pr-arrow-rose)" />

          <Box x={780} y={70} width={170} title="Human review" fill={colors.blueLight} accent={colors.blue} />

          <path d="M850 140C850 190 320 190 320 140" fill="none" stroke={colors.amber} strokeWidth="2" markerEnd="url(#pr-arrow-amber)" />
          <text x="520" y="208" textAnchor="middle" fill={colors.amber} fontSize="11.5" fontWeight="700">Request changes</text>

          <Box x={780} y={280} width={200} title="Merge by authorized owner" fill={colors.tealLight} accent={colors.teal} />
          <path d="M880 140V270" stroke={colors.teal} strokeWidth="2" markerEnd="url(#pr-arrow-teal)" />
          <text x="892" y="210" fill={colors.teal} fontSize="11.5" fontWeight="700">Approve</text>

          <text x="20" y="370" fill={colors.muted} fontSize="12">CI, security scanning, required human approval, and branch protections remain the authoritative gates.</text>
        </svg>
      </div>
      <figcaption className="sr-only">
        A pull request moves from task and acceptance criteria, through the engineer and coding agent producing a
        diff, through automated checks that either pass to human review or fail into a fix-and-rerun loop, and from
        human review either back to the engineer for requested changes or forward to merge by an authorized owner.
      </figcaption>
    </figure>
  );
}
