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
  storage,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  title: string[];
  fill: string;
  accent: string;
  storage?: boolean;
}) {
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} rx="14" fill={fill} stroke={accent} strokeWidth="1.5" />
      {storage && (
        <>
          <line x1={x + 14} y1={y + 12} x2={x + width - 14} y2={y + 12} stroke={accent} strokeWidth="1.5" strokeOpacity=".5" />
          <line x1={x + 14} y1={y + 18} x2={x + width - 14} y2={y + 18} stroke={accent} strokeWidth="1.5" strokeOpacity=".5" />
        </>
      )}
      {title.map((line, i) => (
        <text
          key={line}
          x={x + width / 2}
          y={y + height / 2 - ((title.length - 1) * 15) / 2 + 5 + i * 15}
          textAnchor="middle"
          fill={colors.ink}
          fontSize="12.5"
          fontWeight="700"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

export function K8sControlPlaneArchitecture() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">Control plane and node architecture</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">The API server is the single front door to etcd; controllers, the scheduler, and kubelets all reconcile through it.</p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="k8s-arch-title k8s-arch-description"
          className="mx-auto block h-auto min-w-[760px] max-w-full"
          role="img"
          viewBox="0 0 900 600"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="k8s-arch-title">kubectl and controllers talk to kube-apiserver, which coordinates etcd, the scheduler, the controller manager, and kubelets, which in turn run Pods through a container runtime; cluster networking also reaches Pods</title>
          <desc id="k8s-arch-description">
            kubectl, CI, and controllers send requests to kube-apiserver. kube-apiserver reads and writes etcd bidirectionally, and drives kube-scheduler, kube-controller-manager, and the kubelet on each node. The kubelet drives a CRI-compatible container runtime and the Pods on that node. Cluster networking and the Service implementation separately reach those Pods.
          </desc>
          <defs>
            <marker id="k8s-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="k8s-arrow-blue" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.blue} />
            </marker>
            <marker id="k8s-arrow-teal" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.teal} />
            </marker>
          </defs>

          <Node x={330} y={20} width={240} height={60} title={["kubectl, CI, and controllers"]} fill={colors.blueLight} accent={colors.blue} />
          <path d="M450 80V128" stroke={colors.line} strokeWidth="2" fill="none" markerEnd="url(#k8s-arrow)" />

          <Node x={330} y={130} width={240} height={60} title={["kube-apiserver"]} fill={colors.tealLight} accent={colors.teal} />

          {/* A <--> E bidirectional */}
          <path d="M408 190C330 215 200 220 125 236" stroke={colors.teal} strokeWidth="2" fill="none" markerEnd="url(#k8s-arrow-teal)" />
          <path d="M120 240C195 228 325 198 405 192" stroke={colors.teal} strokeWidth="2" fill="none" markerEnd="url(#k8s-arrow-teal)" />

          <path d="M418 190C380 215 345 220 318 236" stroke={colors.line} strokeWidth="2" fill="none" markerEnd="url(#k8s-arrow)" />
          <path d="M470 190C480 212 490 220 503 236" stroke={colors.line} strokeWidth="2" fill="none" markerEnd="url(#k8s-arrow)" />
          <path d="M520 190C570 215 650 222 700 236" stroke={colors.line} strokeWidth="2" fill="none" markerEnd="url(#k8s-arrow)" />

          <Node x={40} y={240} width={160} height={60} title={["etcd"]} fill={colors.slateLight} accent={colors.slate} storage />
          <Node x={230} y={240} width={170} height={60} title={["kube-scheduler"]} fill={colors.blueLight} accent={colors.blue} />
          <Node x={430} y={240} width={190} height={60} title={["kube-controller-manager"]} fill={colors.blueLight} accent={colors.blue} />
          <Node x={650} y={240} width={190} height={60} title={["kubelet on each node"]} fill={colors.blueLight} accent={colors.blue} />

          {/* K -> R and K -> P */}
          <path d="M715 300C700 325 670 345 640 358" stroke={colors.line} strokeWidth="2" fill="none" markerEnd="url(#k8s-arrow)" />
          <path d="M770 300C790 335 800 355 800 378" stroke={colors.line} strokeWidth="2" fill="none" markerEnd="url(#k8s-arrow)" />

          <Node x={460} y={360} width={260} height={60} title={["CRI-compatible", "container runtime"]} fill={colors.amberLight} accent={colors.amber} />
          <Node x={730} y={360} width={150} height={60} title={["Pods"]} fill={colors.roseLight} accent={colors.rose} />

          {/* N -> P */}
          <Node x={40} y={470} width={340} height={70} title={["Cluster networking and", "Service implementation"]} fill={colors.tealLight} accent={colors.teal} />
          <path d="M380 490C560 470 740 450 800 422" stroke={colors.teal} strokeWidth="2" fill="none" markerEnd="url(#k8s-arrow-teal)" />

          <text x="40" y="580" fill={colors.muted} fontSize="12">Only the API server talks to etcd; every other component reconciles state through it.</text>
        </svg>
      </div>
      <figcaption className="sr-only">
        kubectl, CI, and controllers call kube-apiserver, which reads and writes etcd and drives kube-scheduler, kube-controller-manager, and the kubelet on each node; the kubelet drives a CRI-compatible container runtime and the node&apos;s Pods, and cluster networking and the Service implementation separately reach those Pods.
      </figcaption>
    </figure>
  );
}
