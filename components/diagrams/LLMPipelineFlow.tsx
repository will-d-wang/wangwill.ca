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

function Step({
  x,
  y,
  width,
  title,
  detail,
  fill,
  accent,
}: {
  x: number;
  y: number;
  width: number;
  title: string;
  detail: string[];
  fill: string;
  accent: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={width} height="100" rx="14" fill={fill} stroke={accent} strokeOpacity=".35" />
      <rect x={x} y={y + 13} width="4" height={74} rx="2" fill={accent} />
      <text x={x + 16} y={y + 34} fill={colors.ink} fontSize="13.5" fontWeight="700">{title}</text>
      {detail.map((line, i) => (
        <text key={line} x={x + 16} y={y + 52 + i * 15} fill={colors.muted} fontSize="11.5">{line}</text>
      ))}
    </g>
  );
}

export function LLMPipelineFlow() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">Training produces a fixed model; inference uses it</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">Three training stages run once; inference is the stage you actually talk to.</p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="llm-pipeline-title llm-pipeline-description"
          className="mx-auto block h-auto min-w-[760px] max-w-full"
          role="img"
          viewBox="0 0 1100 300"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="llm-pipeline-title">Pretraining, fine-tuning, and alignment produce a deployed model, which is then used at inference</title>
          <desc id="llm-pipeline-description">
            A text corpus feeds pretraining, producing a base model. The base model is fine-tuned on instruction examples, then aligned using human or model feedback, producing a deployed assistant model. A dashed arrow shows that model being used at inference time on a prompt, which is a separate, non-learning stage.
          </desc>
          <defs>
            <marker id="pipeline-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="pipeline-arrow-teal" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.teal} />
            </marker>
          </defs>

          <Step x={30} y={40} width={140} title="Text, code, image corpus" detail={["The raw training", "data."]} fill={colors.blueLight} accent={colors.blue} />
          <path d="M170 90H198" stroke={colors.line} strokeWidth="2" markerEnd="url(#pipeline-arrow)" />

          <Step x={200} y={40} width={140} title="Pretraining" detail={["Predict the next token,", "over and over, across", "the corpus."]} fill={colors.tealLight} accent={colors.teal} />
          <path d="M340 90H368" stroke={colors.line} strokeWidth="2" markerEnd="url(#pipeline-arrow)" />

          <Step x={370} y={40} width={140} title="Base model" detail={["Fluent, but not yet", "instruction-following."]} fill={colors.slateLight} accent={colors.slate} />
          <path d="M510 90H538" stroke={colors.line} strokeWidth="2" markerEnd="url(#pipeline-arrow)" />

          <Step x={540} y={40} width={140} title="Fine-tuning" detail={["Trained on instruction +", "good-response pairs."]} fill={colors.tealLight} accent={colors.teal} />
          <path d="M680 90H708" stroke={colors.line} strokeWidth="2" markerEnd="url(#pipeline-arrow)" />

          <Step x={710} y={40} width={140} title="Alignment (e.g. RLHF)" detail={["Feedback shapes tone,", "refusals, and preferred", "answers."]} fill={colors.amberLight} accent={colors.amber} />
          <path d="M850 90H878" stroke={colors.line} strokeWidth="2" markerEnd="url(#pipeline-arrow)" />

          <Step x={880} y={40} width={190} title="Deployed assistant model" detail={["Fixed parameters —", "training is done."]} fill={colors.roseLight} accent={colors.rose} />

          <path d="M975 140V180" stroke={colors.teal} strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#pipeline-arrow-teal)" />

          <rect x="765" y="182" width="300" height="80" rx="14" fill="none" stroke={colors.teal} strokeWidth="1.5" strokeDasharray="5 5" />
          <text x="785" y="210" fill={colors.teal} fontSize="13.5" fontWeight="700">Inference — no further learning</text>
          <text x="785" y="230" fill={colors.muted} fontSize="11.5">Your prompt + context in,</text>
          <text x="785" y="246" fill={colors.muted} fontSize="11.5">a response out, using the fixed weights above.</text>

          <text x="30" y="285" fill={colors.muted} fontSize="12">Everything left of the dashed line happens once, before you ever send a message.</text>
        </svg>
      </div>
      <figcaption className="sr-only">A text corpus is pretrained into a base model, fine-tuned on instructions, and aligned with feedback to produce a deployed model; inference then uses that fixed model on your prompt.</figcaption>
    </figure>
  );
}
