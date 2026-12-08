const colors = {
  ink: "#172b3a",
  muted: "#526777",
  line: "#a8bac2",
  blue: "#315c8c",
  blueLight: "#edf3fb",
  teal: "#0f766e",
  tealLight: "#e7f5f2",
  amber: "#a85d12",
  amberLight: "#fff4e5",
  rose: "#a43e51",
  roseLight: "#fff0f1",
};

function Node({
  x,
  y,
  width,
  title,
  accent,
  fill,
}: {
  x: number;
  y: number;
  width: number;
  title: string;
  accent: string;
  fill: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={width} height="48" rx="10" fill={fill} stroke={accent} strokeOpacity=".45" />
      <text x={x + width / 2} y={y + 30} textAnchor="middle" fill={colors.ink} fontSize="11.5" fontWeight="700">
        {title}
      </text>
    </g>
  );
}

function Traffic({ pathId, color, dur, begin = "0s" }: { pathId: string; color: string; dur: string; begin?: string }) {
  return (
    <circle r="4" fill={color}>
      <animateMotion dur={dur} begin={begin} repeatCount="indefinite">
        <mpath href={`#${pathId}`} />
      </animateMotion>
    </circle>
  );
}

export function K8sPostmortemLoop() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">
          Incident to postmortem
        </p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">
          Without the loop back into the system, the next incident is the same incident.
        </p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="k8s-postmortem-title k8s-postmortem-description"
          className="mx-auto block h-auto min-w-[920px] max-w-full"
          role="img"
          viewBox="0 0 1000 300"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="k8s-postmortem-title">A postmortem closes the loop from incident back into the system; skipping it repeats the incident</title>
          <desc id="k8s-postmortem-description">
            Signal, acknowledgement, and mitigation stop the bleeding quickly. Root cause analysis is a separate,
            slower step. A postmortem with contributing factors and owned action items feeds back into the system
            as a durable change. Without that artifact, the system returns to its prior state and the same failure
            mode remains, ready to recur.
          </desc>
          <defs>
            <marker id="pm-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="pm-arrow-teal" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.teal} />
            </marker>
            <marker id="pm-arrow-rose" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.rose} />
            </marker>
          </defs>

          <Node x={20} y={30} width={130} title="Signal fires" accent={colors.rose} fill={colors.roseLight} />
          <path id="pm-f1" d="M150 54H175" stroke={colors.line} strokeWidth="2" markerEnd="url(#pm-arrow)" fill="none" />
          <Traffic pathId="pm-f1" color={colors.rose} dur="1.2s" />

          <Node x={177} y={30} width={130} title="Acknowledge" accent={colors.rose} fill={colors.roseLight} />
          <path id="pm-f2" d="M307 54H332" stroke={colors.line} strokeWidth="2" markerEnd="url(#pm-arrow)" fill="none" />
          <Traffic pathId="pm-f2" color={colors.rose} dur="1.2s" begin="0.3s" />

          <Node x={334} y={30} width={160} title="Mitigate (stop bleeding)" accent={colors.amber} fill={colors.amberLight} />
          <path id="pm-f3" d="M494 54H519" stroke={colors.line} strokeWidth="2" markerEnd="url(#pm-arrow)" fill="none" />
          <Traffic pathId="pm-f3" color={colors.amber} dur="1.2s" begin="0.6s" />

          <Node x={521} y={30} width={180} title="Root cause (separate, slower)" accent={colors.amber} fill={colors.amberLight} />
          <path id="pm-f4" d="M611 78V110" stroke={colors.line} strokeWidth="2" markerEnd="url(#pm-arrow)" fill="none" />
          <Traffic pathId="pm-f4" color={colors.amber} dur="1.2s" begin="0.9s" />

          <rect x="401" y="110" width="420" height="80" rx="12" fill={colors.tealLight} stroke={colors.teal} strokeOpacity=".4" />
          <text x="421" y="132" fill={colors.ink} fontSize="12.5" fontWeight="700">
            Postmortem artifact
          </text>
          <text x="421" y="150" fill={colors.muted} fontSize="10.5">
            Timeline · blast radius · contributing factors (plural)
          </text>
          <text x="421" y="167" fill={colors.muted} fontSize="10.5">
            Action items with owners and dates
          </text>

          <path
            id="pm-loop"
            d="M401 150H260V54H150"
            stroke={colors.teal}
            strokeWidth="2"
            strokeDasharray="5 5"
            fill="none"
            markerEnd="url(#pm-arrow-teal)"
          />
          <Traffic pathId="pm-loop" color={colors.teal} dur="2.6s" begin="1.2s" />
          <text x="150" y="100" fill={colors.teal} fontSize="10.5" fontWeight="700">
            durable change to the system
          </text>

          <path
            id="pm-skip"
            d="M611 110V220H260V54"
            stroke={colors.rose}
            strokeWidth="2"
            strokeDasharray="2 4"
            fill="none"
            markerEnd="url(#pm-arrow-rose)"
          />
          <Traffic pathId="pm-skip" color={colors.rose} dur="2.8s" begin="1.5s" />
          <text x="280" y="236" fill={colors.rose} fontSize="11" fontWeight="700">
            no postmortem — nothing in the system changed, the same signal fires again
          </text>
        </svg>
      </div>
      <figcaption className="sr-only">
        Mitigation stops the bleeding quickly; root cause analysis and a postmortem artifact with contributing
        factors and owned action items are what actually change the system. Skipping the postmortem routes back to
        the original signal recurring.
      </figcaption>
    </figure>
  );
}
