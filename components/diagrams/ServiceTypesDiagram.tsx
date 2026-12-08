const colors = {
  ink: "#172b3a",
  muted: "#64748b",
  line: "#cbd5e1",
  blue: "#3457d5",
  blueLight: "#eef2ff",
  teal: "#0f8a6a",
  tealLight: "#e9f8f2",
  orange: "#e0661c",
  orangeLight: "#fdf0e6",
  rose: "#e0483f",
};

// Vertical center of the diagram row within each panel, and the three pod slots around it.
const CY = 122;
const POD_TOPS = [58, 102, 146];

function Person({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="-10" r="5" fill={color} />
      <path d="M-9 10C-9 1 -5 -2 0 -2 5 -2 9 1 9 10" fill={color} />
    </g>
  );
}

function PodHex({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <polygon points="18,0 34,10 34,30 18,40 2,30 2,10" fill={color} />
      <text x="18" y="24" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="700">
        pod
      </text>
    </g>
  );
}

function Blocked({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="0" r="9" fill="none" stroke={colors.rose} strokeWidth="2.5" />
      <path d="M-6.5 -6.5 6.5 6.5" stroke={colors.rose} strokeWidth="2.5" />
    </g>
  );
}

function Cloud({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <path
      transform={`translate(${x} ${y})`}
      d="M8 20C3 20 0 17 0 13 0 9.5 2.7 7 6 7 7 3 11 0 16 0 21 0 25 3.5 26 8 30 8.5 33 12 33 16 33 20 29.5 20 25 20Z"
      fill={color}
    />
  );
}

function Traffic({
  pathId,
  color,
  dur,
  begin = "0s",
}: {
  pathId: string;
  color: string;
  dur: string;
  begin?: string;
}) {
  return (
    <circle r="4" fill={color}>
      <animateMotion dur={dur} begin={begin} repeatCount="indefinite">
        <mpath href={`#${pathId}`} />
      </animateMotion>
    </circle>
  );
}

function PanelTitle({ title, note, accent }: { title: string; note: string; accent: string }) {
  return (
    <>
      <rect x="24" y="22" width="4" height="22" rx="2" fill={accent} />
      <text x="38" y="40" fill={colors.ink} fontSize="19" fontWeight="800">
        {title}
      </text>
      <text x="728" y="32" textAnchor="end" fill={accent} fontSize="11" fontWeight="700">
        {note}
      </text>
    </>
  );
}

export function ServiceTypesDiagram() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="mb-4">
        <span className="inline-block rounded-full border border-slate-300 px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-slate-500 dark:border-neutral-600 dark:text-neutral-400">
          KUBERNETES NETWORKING · SERVICES
        </span>
        <h3 className="mt-3 mb-1 text-2xl font-extrabold">
          <span style={{ color: colors.blue }}>ClusterIP</span>{" "}
          <span className="text-slate-400 dark:text-neutral-500">vs</span>{" "}
          <span style={{ color: colors.teal }}>NodePort</span>{" "}
          <span className="text-slate-400 dark:text-neutral-500">vs</span>{" "}
          <span style={{ color: colors.orange }}>LoadBalancer</span>
        </h3>
        <p className="m-0 text-sm text-slate-600 dark:text-neutral-300">
          Three ways to expose your pods. Who can reach them?
        </p>
      </div>

      <div className="overflow-x-auto">
        <svg
          aria-labelledby="service-types-title service-types-description"
          className="mx-auto block h-auto min-w-[680px] max-w-full"
          role="img"
          viewBox="0 0 760 740"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="service-types-title">ClusterIP, NodePort, and LoadBalancer Service types</title>
          <desc id="service-types-description">
            ClusterIP only reaches Pods from inside the cluster. NodePort additionally opens a fixed port on every
            node. LoadBalancer adds a cloud-provisioned external IP in front of the nodes. Animated dots show the
            direction traffic can flow in each case.
          </desc>
          <defs>
            <marker id="svc-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0 0 8 4 0 8Z" fill={colors.line} />
            </marker>
          </defs>

          {/* Panel 1: ClusterIP */}
          <g transform="translate(0 0)">
            <rect x="4" y="4" width="752" height="220" rx="16" fill="#fff" stroke="#e5eaed" />
            <PanelTitle title="ClusterIP" note="INSIDE THE CLUSTER ONLY" accent={colors.blue} />

            <Person x={62} y={CY} color={colors.rose} />
            <text x="62" y={CY + 28} textAnchor="middle" fill={colors.muted} fontSize="10">
              Outside user
            </text>
            <path id="svc-blocked" d={`M78 ${CY}H165`} stroke={colors.rose} strokeDasharray="4 4" fill="none" />
            <Traffic pathId="svc-blocked" color={colors.rose} dur="2.2s" />
            <Blocked x={180} y={CY} />

            <rect x="210" y="68" width="430" height="108" rx="10" fill="none" stroke={colors.blue} strokeDasharray="4 3" />
            <text x="222" y="84" fill={colors.blue} fontSize="9" fontWeight="700" letterSpacing="1.5">
              CLUSTER
            </text>

            <polygon
              points="270,0 296,14 296,42 270,56 244,42 244,14"
              fill={colors.blue}
              transform={`translate(0 ${CY - 28})`}
            />
            <text x="270" y={CY} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">
              app
            </text>

            <path id="svc-app-to-svc" d={`M296 ${CY}H400`} stroke={colors.line} markerEnd="url(#svc-arrow)" fill="none" />
            <Traffic pathId="svc-app-to-svc" color={colors.blue} dur="1.6s" />

            <rect x="402" y={CY - 22} width="92" height="44" rx="10" fill={colors.blueLight} stroke={colors.blue} />
            <text x="448" y={CY - 4} textAnchor="middle" fill={colors.ink} fontSize="10" fontWeight="700">
              Service
            </text>
            <text x="448" y={CY + 11} textAnchor="middle" fill={colors.muted} fontSize="9">
              10.96.8.12
            </text>

            <path id="svc-svc-to-pods1" d={`M494 ${CY}H580V${POD_TOPS[0] + 20}`} stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <path id="svc-svc-to-pods2" d={`M494 ${CY}H580V${POD_TOPS[1] + 20}`} stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <path id="svc-svc-to-pods3" d={`M494 ${CY}H580V${POD_TOPS[2] + 20}`} stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <Traffic pathId="svc-svc-to-pods1" color={colors.blue} dur="1.4s" begin="0.3s" />
            <Traffic pathId="svc-svc-to-pods2" color={colors.blue} dur="1.4s" begin="0.6s" />
            <Traffic pathId="svc-svc-to-pods3" color={colors.blue} dur="1.4s" begin="0.9s" />

            <PodHex x={580} y={POD_TOPS[0]} color={colors.blue} />
            <PodHex x={580} y={POD_TOPS[1]} color={colors.blue} />
            <PodHex x={580} y={POD_TOPS[2]} color={colors.blue} />

            <text x="24" y="204" fill={colors.muted} fontSize="11">
              Use for: <tspan fill={colors.blue} fontWeight="700">internal APIs, databases, microservices</tspan>
            </text>
          </g>

          {/* Panel 2: NodePort */}
          <g transform="translate(0 228)">
            <rect x="4" y="4" width="752" height="220" rx="16" fill="#fff" stroke="#e5eaed" />
            <PanelTitle title="NodePort" note="OPENS A PORT ON EVERY NODE" accent={colors.teal} />

            <Person x={62} y={CY} color={colors.teal} />
            <text x="62" y={CY + 28} textAnchor="middle" fill={colors.muted} fontSize="10">
              Users
            </text>

            <path id="np-user-n1" d={`M78 ${CY}H190V${CY - 40}`} stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <path id="np-user-n2" d={`M78 ${CY}H190V${CY + 40}`} stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <Traffic pathId="np-user-n1" color={colors.teal} dur="1.6s" />
            <Traffic pathId="np-user-n2" color={colors.teal} dur="1.6s" begin="0.4s" />

            <rect x="190" y={CY - 59} width="100" height="38" rx="10" fill="#fff" stroke={colors.teal} strokeWidth="1.5" />
            <text x="240" y={CY - 43} textAnchor="middle" fill={colors.ink} fontSize="10" fontWeight="700">
              Node 1
            </text>
            <text x="240" y={CY - 29} textAnchor="middle" fill={colors.muted} fontSize="9">
              IP:30080
            </text>

            <rect x="190" y={CY + 21} width="100" height="38" rx="10" fill="#fff" stroke={colors.teal} strokeWidth="1.5" />
            <text x="240" y={CY + 37} textAnchor="middle" fill={colors.ink} fontSize="10" fontWeight="700">
              Node 2
            </text>
            <text x="240" y={CY + 51} textAnchor="middle" fill={colors.muted} fontSize="9">
              IP:30080
            </text>

            <path id="np-n1-svc" d={`M290 ${CY - 40}H400V${CY - 10}`} stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <path id="np-n2-svc" d={`M290 ${CY + 40}H400V${CY + 10}`} stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <Traffic pathId="np-n1-svc" color={colors.teal} dur="1.4s" begin="0.2s" />
            <Traffic pathId="np-n2-svc" color={colors.teal} dur="1.4s" begin="0.6s" />

            <rect x="402" y={CY - 22} width="92" height="44" rx="10" fill={colors.tealLight} stroke={colors.teal} />
            <text x="448" y={CY - 4} textAnchor="middle" fill={colors.ink} fontSize="10" fontWeight="700">
              Service
            </text>
            <text x="448" y={CY + 11} textAnchor="middle" fill={colors.muted} fontSize="9">
              port 30080
            </text>

            <path id="np-svc-to-pods1" d={`M494 ${CY}H580V${POD_TOPS[0] + 20}`} stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <path id="np-svc-to-pods2" d={`M494 ${CY}H580V${POD_TOPS[1] + 20}`} stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <path id="np-svc-to-pods3" d={`M494 ${CY}H580V${POD_TOPS[2] + 20}`} stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <Traffic pathId="np-svc-to-pods1" color={colors.teal} dur="1.4s" begin="0.3s" />
            <Traffic pathId="np-svc-to-pods2" color={colors.teal} dur="1.4s" begin="0.6s" />
            <Traffic pathId="np-svc-to-pods3" color={colors.teal} dur="1.4s" begin="0.9s" />

            <PodHex x={580} y={POD_TOPS[0]} color={colors.teal} />
            <PodHex x={580} y={POD_TOPS[1]} color={colors.teal} />
            <PodHex x={580} y={POD_TOPS[2]} color={colors.teal} />

            <text x="24" y="204" fill={colors.muted} fontSize="11">
              Use for: <tspan fill={colors.teal} fontWeight="700">dev, testing, quick demos (ports 30000-32767)</tspan>
            </text>
          </g>

          {/* Panel 3: LoadBalancer */}
          <g transform="translate(0 456)">
            <rect x="4" y="4" width="752" height="220" rx="16" fill="#fff" stroke="#e5eaed" />
            <PanelTitle title="LoadBalancer" note="ONE PUBLIC IP FROM THE CLOUD" accent={colors.orange} />

            <Person x={62} y={CY} color={colors.orange} />
            <text x="62" y={CY + 28} textAnchor="middle" fill={colors.muted} fontSize="10">
              Internet
            </text>

            <path id="lb-user-lb" d={`M78 ${CY}H160`} stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <Traffic pathId="lb-user-lb" color={colors.orange} dur="1.4s" />

            <Cloud x={163} y={CY - 24} color={colors.orange} />
            <text x="196" y={CY + 36} textAnchor="middle" fill={colors.ink} fontSize="10" fontWeight="700">
              Load Balancer
            </text>
            <text x="196" y={CY + 50} textAnchor="middle" fill={colors.muted} fontSize="9">
              34.120.8.2
            </text>

            <path id="lb-n1" d={`M229 ${CY}H320V${CY - 40}`} stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <path id="lb-n2" d={`M229 ${CY}H320`} stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <path id="lb-n3" d={`M229 ${CY}H320V${CY + 40}`} stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <Traffic pathId="lb-n1" color={colors.orange} dur="1.3s" begin="0.2s" />
            <Traffic pathId="lb-n2" color={colors.orange} dur="1.3s" begin="0.5s" />
            <Traffic pathId="lb-n3" color={colors.orange} dur="1.3s" begin="0.8s" />

            <rect x="322" y={CY - 56} width="76" height="32" rx="8" fill="#fff" stroke={colors.orange} strokeWidth="1.5" />
            <text x="360" y={CY - 36} textAnchor="middle" fill={colors.ink} fontSize="9" fontWeight="700">
              Node 1
            </text>
            <rect x="322" y={CY - 16} width="76" height="32" rx="8" fill="#fff" stroke={colors.orange} strokeWidth="1.5" />
            <text x="360" y={CY + 4} textAnchor="middle" fill={colors.ink} fontSize="9" fontWeight="700">
              Node 2
            </text>
            <rect x="322" y={CY + 24} width="76" height="32" rx="8" fill="#fff" stroke={colors.orange} strokeWidth="1.5" />
            <text x="360" y={CY + 44} textAnchor="middle" fill={colors.ink} fontSize="9" fontWeight="700">
              Node 3
            </text>

            <path id="lb-n1-pod" d={`M398 ${CY - 40}H${580 - 2}V${POD_TOPS[0] + 20}`} stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <path id="lb-n2-pod" d={`M398 ${CY}H${580 - 2}V${POD_TOPS[1] + 20}`} stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <path id="lb-n3-pod" d={`M398 ${CY + 40}H${580 - 2}V${POD_TOPS[2] + 20}`} stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <Traffic pathId="lb-n1-pod" color={colors.orange} dur="1.1s" begin="0.3s" />
            <Traffic pathId="lb-n2-pod" color={colors.orange} dur="1.1s" begin="0.6s" />
            <Traffic pathId="lb-n3-pod" color={colors.orange} dur="1.1s" begin="0.9s" />

            <PodHex x={580} y={POD_TOPS[0]} color={colors.orange} />
            <PodHex x={580} y={POD_TOPS[1]} color={colors.orange} />
            <PodHex x={580} y={POD_TOPS[2]} color={colors.orange} />

            <rect x="640" y={CY - 20} width="100" height="40" rx="10" fill={colors.orangeLight} stroke={colors.orange} />
            <text x="690" y={CY - 2} textAnchor="middle" fill={colors.ink} fontSize="9" fontWeight="700">
              1 public IP
            </text>
            <text x="690" y={CY + 12} textAnchor="middle" fill={colors.muted} fontSize="9">
              per Service
            </text>

            <text x="24" y="204" fill={colors.muted} fontSize="11">
              Use for: <tspan fill={colors.orange} fontWeight="700">production apps that the internet must reach</tspan>
            </text>
          </g>

          {/* Legend */}
          <g transform="translate(24 700)">
            <circle cx="6" cy="0" r="4" fill={colors.blue} />
            <text x="16" y="4" fill={colors.muted} fontSize="10">
              internal traffic
            </text>
            <circle cx="150" cy="0" r="4" fill={colors.teal} />
            <text x="160" y="4" fill={colors.muted} fontSize="10">
              via node port
            </text>
            <circle cx="290" cy="0" r="4" fill={colors.orange} />
            <text x="300" y="4" fill={colors.muted} fontSize="10">
              via cloud LB
            </text>
            <circle cx="420" cy="0" r="4" fill={colors.rose} />
            <text x="430" y="4" fill={colors.muted} fontSize="10">
              blocked
            </text>
          </g>
        </svg>
      </div>
      <figcaption className="sr-only">
        ClusterIP exposes Pods only inside the cluster. NodePort additionally opens a static port on every node.
        LoadBalancer adds a cloud-provisioned external IP that spreads traffic across nodes.
      </figcaption>
    </figure>
  );
}
