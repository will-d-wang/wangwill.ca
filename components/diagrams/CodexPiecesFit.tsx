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
  slate: "#64748b",
  slateLight: "#f1f5f9",
};

function Box({ x, y, w, h, lines, fill, accent, fontSize = 13 }: { x: number; y: number; w: number; h: number; lines: string[]; fill: string; accent: string; fontSize?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="12" fill={fill} stroke={accent} strokeWidth="1.5" />
      {lines.map((line, i) => (
        <text key={line} x={x + w / 2} y={y + h / 2 - ((lines.length - 1) * (fontSize + 3)) / 2 + i * (fontSize + 3) + fontSize / 2.6} textAnchor="middle" fill={colors.ink} fontSize={fontSize} fontWeight="700">{line}</text>
      ))}
    </g>
  );
}

export function CodexPiecesFit() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">How the pieces fit</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">A Codex session uses AGENTS.md guidance, acts with tools or delegates to a subagent, inside a sandboxed session.</p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="codex-fit-title codex-fit-description"
          className="mx-auto block h-auto min-w-[640px] max-w-full"
          role="img"
          viewBox="0 0 820 440"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="codex-fit-title">How a prompt flows through a Codex session, work options, and results, surrounded by the sandbox and session</title>
          <desc id="codex-fit-description">
            A prompt stating the task for this session flows into a Codex session, which uses AGENTS.md guidance.
            The session leads to work options: delegate or act directly. Work options produce results: a diff,
            command output, and checks. A subagent, defined in .codex/agents TOML files as a bounded thread,
            delegates into work options. Tools such as file, terminal, and sandboxed execution are used by work
            options. The session and sandbox, which supply the model, permissions, and approval mode, surround the
            whole session.
          </desc>
          <defs>
            <marker id="codex-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="codex-arrow-amber" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.amber} />
            </marker>
          </defs>

          <rect x={30} y={30} width={600} height={300} rx="22" fill={colors.amberLight} stroke={colors.amber} strokeWidth="1.5" strokeDasharray="6 4" />
          <text x={54} y={60} fill={colors.amber} fontSize="13" fontWeight="700">Session / sandbox — model, permissions, approval mode</text>

          <Box x={70} y={90} w={160} h={60} lines={["Prompt", "Task for this session"]} fill={colors.blueLight} accent={colors.blue} fontSize={12.5} />
          <path d="M230 120H258" stroke={colors.line} strokeWidth="2" markerEnd="url(#codex-arrow)" />

          <Box x={260} y={90} w={190} h={60} lines={["Codex session", "Uses AGENTS.md guidance"]} fill={colors.tealLight} accent={colors.teal} fontSize={12.5} />
          <path d="M450 120H478" stroke={colors.line} strokeWidth="2" markerEnd="url(#codex-arrow)" />

          <Box x={480} y={90} w={200} h={60} lines={["Work options", "Delegate or act directly"]} fill={colors.blueLight} accent={colors.blue} fontSize={12.5} />

          <path d="M580 150V220" stroke={colors.line} strokeWidth="2" markerEnd="url(#codex-arrow)" />
          <Box x={400} y={222} w={360} h={60} lines={["Results", "Diff, command output, and checks"]} fill={colors.roseLight} accent={colors.rose} fontSize={12.5} />

          <Box x={70} y={222} w={210} h={60} lines={["Subagent", ".codex/agents/*.toml, bounded thread"]} fill={colors.slateLight} accent={colors.slate} fontSize={11.5} />
          <path d="M280 240 L478 130" fill="none" stroke={colors.amber} strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#codex-arrow-amber)" />
          <text x="300" y="195" fill={colors.amber} fontSize="11" fontWeight="700">delegate</text>

          <rect x="70" y="340" width="330" height="60" rx="12" fill={colors.blueLight} stroke={colors.blue} strokeWidth="1.25" />
          <text x="86" y="364" fill={colors.ink} fontSize="12" fontWeight="700">Tools</text>
          <text x="86" y="382" fill={colors.muted} fontSize="11">File, terminal, sandboxed execution</text>
          <path d="M400 360 L580 150" fill="none" stroke={colors.amber} strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#codex-arrow-amber)" />
          <text x="420" y="300" fill={colors.amber} fontSize="11" fontWeight="700">use</text>

          <text x="40" y="430" fill={colors.muted} fontSize="12">The sandbox and session supply the model, permissions, and approval mode around all of it.</text>
        </svg>
      </div>
      <figcaption className="sr-only">
        A prompt flows into a Codex session that uses AGENTS.md guidance, leading to work options that either
        delegate to a subagent or use tools directly, producing results (diff, command output, and checks); the
        session and sandbox surround the whole flow with the model, permissions, and approval mode.
      </figcaption>
    </figure>
  );
}
