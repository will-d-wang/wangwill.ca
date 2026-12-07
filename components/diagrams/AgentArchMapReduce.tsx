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
  height = 68,
  title,
  fill,
  accent,
}: {
  x: number;
  y: number;
  width: number;
  height?: number;
  title: string;
  fill: string;
  accent: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} rx="16" fill={fill} stroke={accent} strokeWidth="1.25" />
      <text x={x + width / 2} y={y + height / 2 + 5} fill={colors.ink} fontSize="13" fontWeight="700" textAnchor="middle">
        {title}
      </text>
    </g>
  );
}

export function AgentArchMapReduce() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-300">Map–reduce agent</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">A large input is split into chunks, processed in parallel, and combined back into one result.</p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="agent-arch-map-reduce-title agent-arch-map-reduce-description"
          className="mx-auto block h-auto min-w-[760px] max-w-full"
          role="img"
          viewBox="0 0 1100 400"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="agent-arch-map-reduce-title">Map-reduce agent fan-out and fan-in</title>
          <desc id="agent-arch-map-reduce-description">
            A large input is mapped into chunks, which three workers process in parallel. The workers' partial results converge on a reduce step that reconciles them into a combined result.
          </desc>
          <defs>
            <marker id="mr-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="mr-arrow-teal" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.teal} />
            </marker>
          </defs>

          <Node x={30} y={166} width={160} height={70} title="Large input" fill={colors.blueLight} accent={colors.blue} />
          <path d="M190 201H218" stroke={colors.line} strokeWidth="2" markerEnd="url(#mr-arrow)" />

          <Node x={220} y={166} width={170} height={70} title="Map into chunks" fill={colors.amberLight} accent={colors.amber} />

          <path d="M390 201H420C440 201 440 70 460 70" fill="none" stroke={colors.line} strokeWidth="2" markerEnd="url(#mr-arrow)" />
          <path d="M390 201H460" fill="none" stroke={colors.line} strokeWidth="2" markerEnd="url(#mr-arrow)" />
          <path d="M390 201H420C440 201 440 330 460 330" fill="none" stroke={colors.line} strokeWidth="2" markerEnd="url(#mr-arrow)" />

          <Node x={460} y={40} width={170} height={60} title="Worker 1" fill={colors.tealLight} accent={colors.teal} />
          <Node x={460} y={170} width={170} height={60} title="Worker 2" fill={colors.tealLight} accent={colors.teal} />
          <Node x={460} y={300} width={170} height={60} title="Worker 3" fill={colors.tealLight} accent={colors.teal} />

          <path d="M630 70H660C680 70 680 201 700 201" fill="none" stroke={colors.teal} strokeWidth="2" markerEnd="url(#mr-arrow-teal)" />
          <path d="M630 200H700" fill="none" stroke={colors.teal} strokeWidth="2" markerEnd="url(#mr-arrow-teal)" />
          <path d="M630 330H660C680 330 680 201 700 201" fill="none" stroke={colors.teal} strokeWidth="2" markerEnd="url(#mr-arrow-teal)" />

          <Node x={700} y={166} width={190} height={70} title="Reduce and reconcile" fill={colors.roseLight} accent={colors.rose} />
          <path d="M890 201H918" stroke={colors.line} strokeWidth="2" markerEnd="url(#mr-arrow)" />
          <Node x={920} y={166} width={160} height={70} title="Combined result" fill={colors.blueLight} accent={colors.blue} />

          <text x="30" y="370" fill={colors.muted} fontSize="12">Preserve identifiers across chunk boundaries and use a defined reduction strategy.</text>
        </svg>
      </div>
      <figcaption className="sr-only">A large input is mapped into chunks, processed by three parallel workers, then reduced and reconciled into one combined result.</figcaption>
    </figure>
  );
}
