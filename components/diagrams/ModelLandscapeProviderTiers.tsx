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

type Group = {
  name: string;
  y: number;
  tiers: string[];
  agent: string;
  accent: string;
  fillLight: string;
};

const groups: Group[] = [
  { name: "Anthropic", y: 20, tiers: ["Fast tier", "Flagship / reasoning tier"], agent: "Coding agent: Claude Code", accent: colors.teal, fillLight: colors.tealLight },
  { name: "OpenAI", y: 150, tiers: ["Fast / mini tier", "Flagship / reasoning tier"], agent: "Coding agent: Codex", accent: colors.blue, fillLight: colors.blueLight },
  { name: "Google", y: 280, tiers: ["Fast tier", "Flagship tier"], agent: "Coding agent: Gemini CLI / other", accent: colors.amber, fillLight: colors.amberLight },
  { name: "Open-weight", y: 410, tiers: ["Llama, Mistral, DeepSeek, Qwen, etc."], agent: "Self-hosted or third-party inference", accent: colors.slate, fillLight: colors.slateLight },
];

export function ModelLandscapeProviderTiers() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">Providers, tiers, and the coding agent on top</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">Each vendor offers a fast tier and a flagship/reasoning tier; the coding agent you pick determines which family you draw from.</p>
      </div>
      <div className="overflow-x-auto px-3 py-5 sm:px-5">
        <svg
          aria-labelledby="model-tiers-title model-tiers-description"
          className="mx-auto block h-auto min-w-[720px] max-w-full"
          role="img"
          viewBox="0 0 900 480"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="model-tiers-title">Model providers and tiers map to the coding agents built on top of them</title>
          <desc id="model-tiers-description">
            Four provider groups each contain one or more capability tiers: Anthropic has a fast tier and a
            flagship/reasoning tier feeding Claude Code; OpenAI has a fast/mini tier and a flagship/reasoning tier
            feeding Codex; Google has a fast tier and a flagship tier feeding Gemini CLI or another agent; and
            open-weight models (Llama, Mistral, DeepSeek, Qwen) feed self-hosted or third-party inference.
          </desc>
          <defs>
            <marker id="tiers-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
          </defs>

          {groups.map((g) => (
            <g key={g.name}>
              <rect x={20} y={g.y} width={420} height={110} rx="18" fill={g.fillLight} stroke={g.accent} strokeWidth="1.5" />
              <text x={40} y={g.y + 26} fill={g.accent} fontSize="15" fontWeight="700">{g.name}</text>
              {g.tiers.map((tier, i) => (
                <g key={tier}>
                  <rect
                    x={40 + i * 195}
                    y={g.y + 40}
                    width={g.tiers.length === 1 ? 380 : 180}
                    height={54}
                    rx="10"
                    fill="#ffffff"
                    stroke={g.accent}
                    strokeOpacity=".5"
                  />
                  <text x={56 + i * 195} y={g.y + 62} fill={colors.ink} fontSize="12" fontWeight="700">{tier}</text>
                </g>
              ))}
              <path d={`M440 ${g.y + 55}H468`} stroke={colors.line} strokeWidth="2" markerEnd="url(#tiers-arrow)" />
              <rect x={470} y={g.y + 25} width={390} height={60} rx="12" fill="#ffffff" stroke={g.accent} strokeWidth="1.5" />
              <text x={490} y={g.y + 60} fill={colors.ink} fontSize="13" fontWeight="700">{g.agent}</text>
            </g>
          ))}

          <text x="20" y="460" fill={colors.muted} fontSize="12">The agent product determines the family and tiers available; the tier you pick inside it sets capability, latency, and cost.</text>
        </svg>
      </div>
      <figcaption className="sr-only">
        Anthropic, OpenAI, and Google each offer a fast tier and a flagship or reasoning tier feeding a specific
        coding agent (Claude Code, Codex, or Gemini CLI); open-weight model families feed self-hosted or
        third-party inference instead.
      </figcaption>
    </figure>
  );
}
