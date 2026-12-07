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

function Box({ x, y, w, h, lines, fill, accent, fontSize = 12.5 }: { x: number; y: number; w: number; h: number; lines: string[]; fill: string; accent: string; fontSize?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" fill={fill} stroke={accent} strokeWidth="1.25" />
      {lines.map((line, i) => (
        <text key={line} x={x + w / 2} y={y + h / 2 - ((lines.length - 1) * (fontSize + 3)) / 2 + i * (fontSize + 3) + fontSize / 2.6} textAnchor="middle" fill={colors.ink} fontSize={fontSize} fontWeight="700">{line}</text>
      ))}
    </g>
  );
}

function Diamond({ cx, cy, w, h, lines, accent }: { cx: number; cy: number; w: number; h: number; lines: string[]; accent: string }) {
  const points = `${cx},${cy - h / 2} ${cx + w / 2},${cy} ${cx},${cy + h / 2} ${cx - w / 2},${cy}`;
  return (
    <g>
      <polygon points={points} fill="#ffffff" stroke={accent} strokeWidth="1.5" />
      {lines.map((line, i) => (
        <text key={line} x={cx} y={cy - ((lines.length - 1) * 13) / 2 + i * 13 + 4} textAnchor="middle" fill={colors.ink} fontSize="12" fontWeight="700">{line}</text>
      ))}
    </g>
  );
}

export function AgentConceptsPiecesFit() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">How the pieces fit</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">A harness assembles context for the model, checks proposed tool calls, and tracks state across the loop.</p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="agent-concepts-fit-title agent-concepts-fit-description"
          className="mx-auto block h-auto min-w-[760px] max-w-full"
          role="img"
          viewBox="0 0 980 440"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="agent-concepts-fit-title">How a user task flows through a harness, context, model, and policy-checked tool calls</title>
          <desc id="agent-concepts-fit-description">
            A user task goes to the harness, which assembles context and instructions for the model. The model
            chooses its next step: respond with a final response, or call a tool. A tool call passes a policy and
            permission check; if allowed, it reaches a tool or environment, producing an observation that returns to
            the harness; if denied or needing approval, it stops or requests approval. The harness also maintains
            state, logs, and limits throughout.
          </desc>
          <defs>
            <marker id="acf-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="acf-arrow-teal" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.teal} />
            </marker>
            <marker id="acf-arrow-rose" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.rose} />
            </marker>
          </defs>

          <Box x={30} y={30} w={140} h={50} lines={["User task"]} fill={colors.blueLight} accent={colors.blue} />
          <path d="M170 55H218" stroke={colors.line} strokeWidth="2" markerEnd="url(#acf-arrow)" />

          <Box x={220} y={30} w={140} h={50} lines={["Harness"]} fill={colors.tealLight} accent={colors.teal} />
          <path d="M360 55H408" stroke={colors.line} strokeWidth="2" markerEnd="url(#acf-arrow)" />

          <Box x={410} y={30} w={170} h={50} lines={["Context and", "instructions"]} fill={colors.blueLight} accent={colors.blue} fontSize={11.5} />
          <path d="M580 55H628" stroke={colors.line} strokeWidth="2" markerEnd="url(#acf-arrow)" />

          <Box x={630} y={30} w={120} h={50} lines={["Model"]} fill={colors.amberLight} accent={colors.amber} />
          <path d="M750 55H778" stroke={colors.line} strokeWidth="2" markerEnd="url(#acf-arrow)" />

          <Diamond cx={850} cy={55} w={160} h={80} lines={["Choose next", "step"]} accent={colors.amber} />

          <path d="M850 95V140" stroke={colors.teal} strokeWidth="2" markerEnd="url(#acf-arrow-teal)" />
          <text x="862" y="120" fill={colors.teal} fontSize="11" fontWeight="700">Respond</text>
          <Box x={760} y={142} w={180} h={46} lines={["Final response"]} fill={colors.tealLight} accent={colors.teal} />

          <path d="M790 25 L600 150" stroke={colors.rose} strokeWidth="2" markerEnd="url(#acf-arrow-rose)" />
          <text x="660" y="130" fill={colors.rose} fontSize="11" fontWeight="700">Call tool</text>

          <Box x={500} y={152} w={200} h={46} lines={["Policy and permission check"]} fill={colors.roseLight} accent={colors.rose} fontSize={11.5} />

          <path d="M560 198V236" stroke={colors.teal} strokeWidth="2" markerEnd="url(#acf-arrow-teal)" />
          <text x="572" y="218" fill={colors.teal} fontSize="11" fontWeight="700">Allowed</text>
          <Box x={460} y={238} w={200} h={46} lines={["Tool or environment"]} fill={colors.blueLight} accent={colors.blue} />

          <path d="M640 198 L780 236" stroke={colors.rose} strokeWidth="2" markerEnd="url(#acf-arrow-rose)" />
          <text x="700" y="222" fill={colors.rose} fontSize="11" fontWeight="700">Denied / needs approval</text>
          <Box x={700} y={238} w={220} h={46} lines={["Stop or request approval"]} fill={colors.roseLight} accent={colors.rose} fontSize={11.5} />

          <path d="M460 284H340" stroke={colors.line} strokeWidth="2" markerEnd="url(#acf-arrow)" />
          <Box x={240} y={238} w={200} h={46} lines={["Observation"]} fill={colors.blueLight} accent={colors.blue} />
          <path d="M290 238V116 C290 88 260 56 220 56" fill="none" stroke={colors.line} strokeWidth="2" markerEnd="url(#acf-arrow)" />

          <Box x={200} y={320} w={300} h={50} lines={["State, logs, and limits"]} fill={colors.slateLight} accent={colors.slate} />
          <path d="M290 76 C250 150 300 280 330 318" fill="none" stroke={colors.slate} strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#acf-arrow)" />

          <text x="30" y="410" fill={colors.muted} fontSize="12">A simple application may have no autonomous loop at all: it can send a prompt once and return the answer.</text>
        </svg>
      </div>
      <figcaption className="sr-only">
        A user task passes through a harness that assembles context for the model; the model either responds or
        proposes a tool call, which goes through a policy and permission check before reaching a tool or being
        stopped; observations return to the harness, which also tracks state, logs, and limits.
      </figcaption>
    </figure>
  );
}
