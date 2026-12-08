const colors = {
  ink: "#172b3a",
  muted: "#526777",
  line: "#c7d2d8",
  blue: "#2f5fa8",
  blueLight: "#eaf1fb",
  teal: "#0f7a63",
  tealLight: "#e8f6f1",
  orange: "#c1591a",
  orangeLight: "#fdf0e6",
  rose: "#b43a4a",
};

function Pod({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <polygon
        points="20,0 38,11 38,33 20,44 2,33 2,11"
        fill={colors.ink}
        fillOpacity=".08"
        stroke={colors.ink}
        strokeOpacity=".35"
      />
      <text x="20" y="26" textAnchor="middle" fill={colors.ink} fontSize="10" fontWeight="700">
        {label}
      </text>
    </g>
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

function PanelHeading({
  index,
  title,
  note,
  accent,
}: {
  index: string;
  title: string;
  note: string;
  accent: string;
}) {
  return (
    <>
      <text x="24" y="24" fill={accent} fontSize="11" fontWeight="700" letterSpacing="1">
        {index}
      </text>
      <text x="24" y="44" fill={colors.ink} fontSize="16" fontWeight="700">
        {title}
      </text>
      <text x="24" y="62" fill={colors.muted} fontSize="11">
        {note}
      </text>
    </>
  );
}

export function ServiceTypesDiagram() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">
          Kubernetes networking · Services
        </p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">
          ClusterIP vs NodePort vs LoadBalancer — three ways to expose Pods, and who can reach them.
        </p>
      </div>
      <div className="overflow-x-auto px-3 py-5 sm:px-5">
        <svg
          aria-labelledby="service-types-title service-types-description"
          className="mx-auto block h-auto min-w-[640px] max-w-full"
          role="img"
          viewBox="0 0 760 560"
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
            <rect x="4" y="4" width="752" height="168" rx="14" fill="#fff" stroke="#e5eaed" />
            <PanelHeading
              index="CLUSTERIP"
              title="ClusterIP"
              note="Reachable only from inside the cluster"
              accent={colors.blue}
            />

            <text x="40" y="118" textAnchor="middle" fill={colors.muted} fontSize="10">
              Outside user
            </text>
            <circle cx="40" cy="100" r="7" fill={colors.rose} />
            <path id="svc-blocked" d="M50 100H150" stroke={colors.rose} strokeDasharray="4 4" fill="none" />
            <circle cx="150" cy="100" r="9" fill="none" stroke={colors.rose} strokeWidth="2" />
            <path d="M144 94 156 106M156 94 144 106" stroke={colors.rose} strokeWidth="2" />
            <Traffic pathId="svc-blocked" color={colors.rose} dur="2.2s" />

            <rect x="190" y="70" width="440" height="80" rx="10" fill="none" stroke={colors.blue} strokeDasharray="4 3" />
            <text x="202" y="86" fill={colors.blue} fontSize="9" fontWeight="700" letterSpacing="1">
              CLUSTER
            </text>

            <rect x="210" y="96" width="60" height="40" rx="8" fill={colors.blueLight} stroke={colors.blue} />
            <text x="240" y="120" textAnchor="middle" fill={colors.ink} fontSize="11" fontWeight="700">
              app
            </text>
            <path id="svc-app-to-svc" d="M270 116H380" stroke={colors.line} markerEnd="url(#svc-arrow)" fill="none" />
            <Traffic pathId="svc-app-to-svc" color={colors.blue} dur="1.6s" />

            <rect x="382" y="96" width="90" height="40" rx="8" fill={colors.blueLight} stroke={colors.blue} />
            <text x="427" y="114" textAnchor="middle" fill={colors.ink} fontSize="10" fontWeight="700">
              Service
            </text>
            <text x="427" y="128" textAnchor="middle" fill={colors.muted} fontSize="9">
              10.96.8.12
            </text>

            <path id="svc-svc-to-pods1" d="M472 116H560V100" stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <path id="svc-svc-to-pods2" d="M472 116H560" stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <path id="svc-svc-to-pods3" d="M472 116H560V132" stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <Traffic pathId="svc-svc-to-pods1" color={colors.blue} dur="1.4s" begin="0.3s" />
            <Traffic pathId="svc-svc-to-pods2" color={colors.blue} dur="1.4s" begin="0.6s" />
            <Traffic pathId="svc-svc-to-pods3" color={colors.blue} dur="1.4s" begin="0.9s" />

            <Pod x={560} y={78} label="pod" />
            <Pod x={560} y={96} label="pod" />
            <Pod x={560} y={114} label="pod" />

            <text x="24" y="156" fill={colors.muted} fontSize="10">
              Use for: internal APIs, databases, service-to-service calls
            </text>
          </g>

          {/* Panel 2: NodePort */}
          <g transform="translate(0 196)">
            <rect x="4" y="4" width="752" height="168" rx="14" fill="#fff" stroke="#e5eaed" />
            <PanelHeading index="NODEPORT" title="NodePort" note="Opens a fixed port on every node" accent={colors.teal} />

            <text x="40" y="118" textAnchor="middle" fill={colors.muted} fontSize="10">
              Users
            </text>
            <circle cx="40" cy="100" r="7" fill={colors.teal} />

            <path id="np-user-n1" d="M50 100H170V90" stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <path id="np-user-n2" d="M50 100H170V130" stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <Traffic pathId="np-user-n1" color={colors.teal} dur="1.6s" />
            <Traffic pathId="np-user-n2" color={colors.teal} dur="1.6s" begin="0.4s" />

            <rect x="170" y="70" width="90" height="36" rx="8" fill={colors.tealLight} stroke={colors.teal} />
            <text x="215" y="86" textAnchor="middle" fill={colors.ink} fontSize="10" fontWeight="700">
              Node 1
            </text>
            <text x="215" y="99" textAnchor="middle" fill={colors.muted} fontSize="9">
              :30080
            </text>

            <rect x="170" y="112" width="90" height="36" rx="8" fill={colors.tealLight} stroke={colors.teal} />
            <text x="215" y="128" textAnchor="middle" fill={colors.ink} fontSize="10" fontWeight="700">
              Node 2
            </text>
            <text x="215" y="141" textAnchor="middle" fill={colors.muted} fontSize="9">
              :30080
            </text>

            <path id="np-n1-svc" d="M260 88H380V106" stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <path id="np-n2-svc" d="M260 130H380V112" stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <Traffic pathId="np-n1-svc" color={colors.teal} dur="1.4s" begin="0.2s" />
            <Traffic pathId="np-n2-svc" color={colors.teal} dur="1.4s" begin="0.6s" />

            <rect x="382" y="96" width="90" height="40" rx="8" fill={colors.tealLight} stroke={colors.teal} />
            <text x="427" y="114" textAnchor="middle" fill={colors.ink} fontSize="10" fontWeight="700">
              Service
            </text>
            <text x="427" y="128" textAnchor="middle" fill={colors.muted} fontSize="9">
              port 30080
            </text>

            <path id="np-svc-to-pods1" d="M472 116H560V100" stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <path id="np-svc-to-pods2" d="M472 116H560" stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <path id="np-svc-to-pods3" d="M472 116H560V132" stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <Traffic pathId="np-svc-to-pods1" color={colors.teal} dur="1.4s" begin="0.3s" />
            <Traffic pathId="np-svc-to-pods2" color={colors.teal} dur="1.4s" begin="0.6s" />
            <Traffic pathId="np-svc-to-pods3" color={colors.teal} dur="1.4s" begin="0.9s" />

            <Pod x={560} y={78} label="pod" />
            <Pod x={560} y={96} label="pod" />
            <Pod x={560} y={114} label="pod" />

            <text x="24" y="156" fill={colors.muted} fontSize="10">
              Use for: dev, testing, quick demos (ports 30000–32767)
            </text>
          </g>

          {/* Panel 3: LoadBalancer */}
          <g transform="translate(0 392)">
            <rect x="4" y="4" width="752" height="164" rx="14" fill="#fff" stroke="#e5eaed" />
            <PanelHeading
              index="LOADBALANCER"
              title="LoadBalancer"
              note="One cloud-provisioned public IP in front of the nodes"
              accent={colors.orange}
            />

            <text x="40" y="118" textAnchor="middle" fill={colors.muted} fontSize="10">
              Internet
            </text>
            <circle cx="40" cy="100" r="7" fill={colors.orange} />

            <path id="lb-user-lb" d="M50 100H150" stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <Traffic pathId="lb-user-lb" color={colors.orange} dur="1.4s" />

            <rect x="152" y="78" width="100" height="44" rx="8" fill={colors.orangeLight} stroke={colors.orange} />
            <text x="202" y="96" textAnchor="middle" fill={colors.ink} fontSize="10" fontWeight="700">
              Load Balancer
            </text>
            <text x="202" y="110" textAnchor="middle" fill={colors.muted} fontSize="9">
              34.120.8.2
            </text>

            <path id="lb-n1" d="M252 90H340V78" stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <path id="lb-n2" d="M252 100H340" stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <path id="lb-n3" d="M252 110H340V132" stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <Traffic pathId="lb-n1" color={colors.orange} dur="1.3s" begin="0.2s" />
            <Traffic pathId="lb-n2" color={colors.orange} dur="1.3s" begin="0.5s" />
            <Traffic pathId="lb-n3" color={colors.orange} dur="1.3s" begin="0.8s" />

            <rect x="342" y="60" width="70" height="30" rx="6" fill="#fff" stroke={colors.orange} />
            <text x="377" y="79" textAnchor="middle" fill={colors.ink} fontSize="9" fontWeight="700">
              Node 1
            </text>
            <rect x="342" y="94" width="70" height="30" rx="6" fill="#fff" stroke={colors.orange} />
            <text x="377" y="113" textAnchor="middle" fill={colors.ink} fontSize="9" fontWeight="700">
              Node 2
            </text>
            <rect x="342" y="128" width="70" height="30" rx="6" fill="#fff" stroke={colors.orange} />
            <text x="377" y="147" textAnchor="middle" fill={colors.ink} fontSize="9" fontWeight="700">
              Node 3
            </text>

            <path id="lb-n1-pod" d="M412 75H460" stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <path id="lb-n2-pod" d="M412 109H460" stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <path id="lb-n3-pod" d="M412 143H460" stroke={colors.line} fill="none" markerEnd="url(#svc-arrow)" />
            <Traffic pathId="lb-n1-pod" color={colors.orange} dur="1.1s" begin="0.3s" />
            <Traffic pathId="lb-n2-pod" color={colors.orange} dur="1.1s" begin="0.6s" />
            <Traffic pathId="lb-n3-pod" color={colors.orange} dur="1.1s" begin="0.9s" />

            <Pod x={460} y={58} label="pod" />
            <Pod x={460} y={92} label="pod" />
            <Pod x={460} y={126} label="pod" />

            <rect x="540" y="86" width="110" height="34" rx="8" fill={colors.orangeLight} stroke={colors.orange} />
            <text x="595" y="107" textAnchor="middle" fill={colors.ink} fontSize="9" fontWeight="700">
              1 public IP per Service
            </text>

            <text x="24" y="152" fill={colors.muted} fontSize="10">
              Use for: production apps that the internet must reach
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
