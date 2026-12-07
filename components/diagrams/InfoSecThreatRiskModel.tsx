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

function Node({
  x,
  y,
  width,
  height,
  title,
  fill,
  accent,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  title: string;
  fill: string;
  accent: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} rx="14" fill={fill} stroke={accent} strokeWidth="1.5" />
      <text x={x + width / 2} y={y + height / 2 + 5} textAnchor="middle" fill={colors.ink} fontSize="13.5" fontWeight="700">
        {title}
      </text>
    </g>
  );
}

export function InfoSecThreatRiskModel() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-rose-700 dark:text-rose-300">Threats, vulnerabilities, attacks, and risk</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">Owners value and defend assets; threat sources turn vulnerabilities into risk against those same assets.</p>
      </div>
      <div className="overflow-x-auto px-3 py-5 sm:px-5">
        <svg
          aria-labelledby="infosec-risk-title infosec-risk-description"
          className="mx-auto block h-auto min-w-[760px] max-w-full"
          role="img"
          viewBox="0 0 1000 490"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="infosec-risk-title">Relationship of owners, assets, threat sources, defenses, and risk</title>
          <desc id="infosec-risk-description">
            Owners of online data and systems value their online assets, deploy defenses, and desire to reduce risk. Defenses reduce risk. Threat sources wish to profit from assets, pose cyber threats, and those cyber threats exploit vulnerabilities and attack assets while increasing risk. Risk itself flows through to assets.
          </desc>
          <defs>
            <marker id="infosec-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="infosec-arrow-blue" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.blue} />
            </marker>
            <marker id="infosec-arrow-rose" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.rose} />
            </marker>
            <marker id="infosec-arrow-teal" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.teal} />
            </marker>
          </defs>

          <Node x={30} y={40} width={250} height={70} title="Owners of online data & systems" fill={colors.blueLight} accent={colors.blue} />
          <Node x={370} y={40} width={200} height={70} title="Defenses" fill={colors.tealLight} accent={colors.teal} />
          <Node x={370} y={210} width={200} height={70} title="Risk" fill={colors.amberLight} accent={colors.amber} />
          <Node x={370} y={380} width={200} height={70} title="Cyber threats" fill={colors.roseLight} accent={colors.rose} />
          <Node x={30} y={380} width={250} height={70} title="Threat sources" fill={colors.roseLight} accent={colors.rose} />
          <Node x={690} y={195} width={270} height={90} title="Online assets" fill={colors.slateLight} accent={colors.slate} />

          {/* Owners --deploy--> Defenses */}
          <path d="M280 75H364" stroke={colors.blue} strokeWidth="2" fill="none" markerEnd="url(#infosec-arrow-blue)" />
          <text x="285" y="68" fill={colors.blue} fontSize="11.5" fontWeight="600">deploy</text>

          {/* Defenses --reduce--> Risk */}
          <path d="M470 110V204" stroke={colors.teal} strokeWidth="2" fill="none" markerEnd="url(#infosec-arrow-teal)" />
          <text x="480" y="162" fill={colors.teal} fontSize="11.5" fontWeight="600">reduce</text>

          {/* Owners --value--> Assets */}
          <path d="M280 60C520 60 560 150 686 220" stroke={colors.blue} strokeWidth="2" fill="none" markerEnd="url(#infosec-arrow-blue)" />
          <text x="520" y="80" fill={colors.blue} fontSize="11.5" fontWeight="600">value</text>

          {/* Owners --desire to reduce--> Risk */}
          <path d="M190 110C190 170 300 220 364 240" stroke={colors.amber} strokeWidth="2" fill="none" strokeDasharray="5 5" markerEnd="url(#infosec-arrow)" />
          <text x="195" y="190" fill={colors.amber} fontSize="11.5" fontWeight="600">desire to reduce</text>

          {/* Risk --> Assets */}
          <path d="M570 248H686" stroke={colors.line} strokeWidth="2" fill="none" markerEnd="url(#infosec-arrow)" />

          {/* Source --pose--> CyberThreats */}
          <path d="M280 415H364" stroke={colors.rose} strokeWidth="2" fill="none" markerEnd="url(#infosec-arrow-rose)" />
          <text x="290" y="408" fill={colors.rose} fontSize="11.5" fontWeight="600">pose</text>

          {/* CyberThreats --increase--> Risk */}
          <path d="M470 378V284" stroke={colors.rose} strokeWidth="2" fill="none" markerEnd="url(#infosec-arrow-rose)" />
          <text x="480" y="340" fill={colors.rose} fontSize="11.5" fontWeight="600">increase</text>

          {/* Source --wish to profit from--> Assets */}
          <path d="M280 430C540 460 620 360 686 290" stroke={colors.rose} strokeWidth="2" fill="none" markerEnd="url(#infosec-arrow-rose)" />
          <text x="430" y="452" fill={colors.rose} fontSize="11.5" fontWeight="600">wish to profit from</text>

          {/* CyberThreats --exploit vulnerabilities & attacks on--> Assets */}
          <path d="M570 400C640 380 660 320 686 270" stroke={colors.rose} strokeWidth="2" fill="none" markerEnd="url(#infosec-arrow-rose)" />
          <text x="585" y="430" fill={colors.rose} fontSize="11" fontWeight="600">exploit vulnerabilities &amp;</text>
          <text x="585" y="444" fill={colors.rose} fontSize="11" fontWeight="600">attack assets</text>

          <text x="30" y="475" fill={colors.muted} fontSize="12">Owners and threat sources pull assets and risk in opposite directions; defenses are the owners&apos; lever on risk.</text>
        </svg>
      </div>
      <figcaption className="sr-only">
        Owners of online data and systems value their assets, deploy defenses, and want to reduce risk; defenses reduce risk. Threat sources want to profit from assets and pose cyber threats, which exploit vulnerabilities, attack assets, and increase risk; risk itself also affects assets.
      </figcaption>
    </figure>
  );
}
