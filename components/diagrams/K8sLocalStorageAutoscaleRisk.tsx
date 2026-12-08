const colors = {
  ink: "#172b3a",
  muted: "#526777",
  line: "#a8bac2",
  teal: "#0f766e",
  tealLight: "#e7f5f2",
  amber: "#a85d12",
  amberLight: "#fff4e5",
  rose: "#a43e51",
  roseLight: "#fff0f1",
};

function Traffic({ pathId, color, dur, begin = "0s" }: { pathId: string; color: string; dur: string; begin?: string }) {
  return (
    <circle r="4" fill={color}>
      <animateMotion dur={dur} begin={begin} repeatCount="indefinite">
        <mpath href={`#${pathId}`} />
      </animateMotion>
    </circle>
  );
}

export function K8sLocalStorageAutoscaleRisk() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-rose-700 dark:text-rose-300">
          Local storage vs. cluster autoscaler
        </p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">
          The autoscaler scales on utilization; it has no idea what data lives on the disk.
        </p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="k8s-local-storage-title k8s-local-storage-description"
          className="mx-auto block h-auto min-w-[920px] max-w-full"
          role="img"
          viewBox="0 0 1000 260"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="k8s-local-storage-title">A node carrying local storage is removed by the cluster autoscaler, stranding its data</title>
          <desc id="k8s-local-storage-description">
            A node with a local PersistentVolume runs a pod pinned to it by node affinity. The cluster autoscaler
            sees low utilization and drains the node. Without safe-to-evict protection or application-level
            replication, the node and its local disk are removed, and the pod either fails to reschedule or
            reschedules onto a new, empty volume, losing the prior data.
          </desc>
          <defs>
            <marker id="ls-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            <marker id="ls-arrow-rose" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.rose} />
            </marker>
          </defs>

          <rect x="20" y="30" width="220" height="130" rx="14" fill={colors.tealLight} stroke={colors.teal} strokeOpacity=".4" />
          <text x="36" y="54" fill={colors.ink} fontSize="12.5" fontWeight="700">
            Node A
          </text>
          <rect x="36" y={66} width="90" height="40" rx="8" fill="#fff" stroke={colors.teal} />
          <text x={81} y={90} textAnchor="middle" fill={colors.ink} fontSize="10.5" fontWeight="700">
            Pod
          </text>
          <rect x="140" y={66} width="80" height="40" rx="8" fill="#fff" stroke={colors.amber} />
          <text x={180} y={86} textAnchor="middle" fill={colors.ink} fontSize="9.5" fontWeight="700">
            Local PV
          </text>
          <text x={180} y={100} textAnchor="middle" fill={colors.muted} fontSize="9">
            node-pinned
          </text>
          <text x="36" y="148" fill={colors.muted} fontSize="10">
            Low utilization, node affinity pins pod here
          </text>

          <path id="ls-to-decision" d="M240 95H315" stroke={colors.line} strokeWidth="2" markerEnd="url(#ls-arrow)" fill="none" />
          <Traffic pathId="ls-to-decision" color={colors.teal} dur="1.6s" />

          <polygon
            points="400,55 470,95 400,135 330,95"
            fill={colors.amberLight}
            stroke={colors.amber}
            strokeOpacity=".6"
          />
          <text x="400" y="91" textAnchor="middle" fill={colors.ink} fontSize="10.5" fontWeight="700">
            Autoscaler
          </text>
          <text x="400" y="105" textAnchor="middle" fill={colors.muted} fontSize="9">
            scale down?
          </text>

          <path
            id="ls-safe"
            d="M400 55V30H560V95"
            stroke={colors.teal}
            strokeWidth="2"
            strokeDasharray="4 4"
            markerEnd="url(#ls-arrow)"
            fill="none"
          />
          <text x="430" y="24" fill={colors.teal} fontSize="10" fontWeight="700">
            safe-to-evict: false
          </text>
          <Traffic pathId="ls-safe" color={colors.teal} dur="1.8s" begin="0.3s" />

          <path id="ls-drain" d="M470 95H560" stroke={colors.rose} strokeWidth="2" markerEnd="url(#ls-arrow-rose)" fill="none" />
          <text x="478" y="83" fill={colors.rose} fontSize="10" fontWeight="700">
            no protection — drain
          </text>
          <Traffic pathId="ls-drain" color={colors.rose} dur="1.5s" begin="0.6s" />

          <rect x="562" y="30" width="200" height="130" rx="14" fill={colors.roseLight} stroke={colors.rose} strokeOpacity=".4">
            <animate attributeName="opacity" values="1;0.35;1" dur="4s" repeatCount="indefinite" />
          </rect>
          <g>
            <animate attributeName="opacity" values="1;0.35;1" dur="4s" repeatCount="indefinite" />
            <text x="578" y="54" fill={colors.ink} fontSize="12.5" fontWeight="700">
              Node removed
            </text>
            <text x="578" y="74" fill={colors.rose} fontSize="10.5" fontWeight="700">
              Local disk goes with it
            </text>
            <text x="578" y="94" fill={colors.muted} fontSize="10">
              No app-level replica elsewhere
            </text>
          </g>

          <path id="ls-reschedule" d="M762 95H840" stroke={colors.rose} strokeWidth="2" markerEnd="url(#ls-arrow-rose)" fill="none" />
          <Traffic pathId="ls-reschedule" color={colors.rose} dur="1.4s" begin="1s" />

          <rect x="842" y="30" width="140" height="130" rx="14" fill={colors.roseLight} stroke={colors.rose} strokeOpacity=".4" />
          <text x="858" y="54" fill={colors.ink} fontSize="11.5" fontWeight="700">
            Pod can&apos;t bind
          </text>
          <text x="858" y="72" fill={colors.muted} fontSize="9.5">
            affinity pointed at
          </text>
          <text x="858" y="86" fill={colors.muted} fontSize="9.5">
            a PV that no longer
          </text>
          <text x="858" y="100" fill={colors.muted} fontSize="9.5">
            exists
          </text>
          <text x="858" y="120" fill={colors.rose} fontSize="10" fontWeight="700">
            or: new empty volume,
          </text>
          <text x="858" y="134" fill={colors.rose} fontSize="10" fontWeight="700">
            silent data loss
          </text>

          <text x="20" y="200" fill={colors.muted} fontSize="12">
            Either replicate at the application layer, or treat &quot;local storage&quot; and &quot;autoscaler-eligible
            node&quot; as mutually exclusive.
          </text>
        </svg>
      </div>
      <figcaption className="sr-only">
        A pod pinned by node affinity to a node with local storage is at risk when the cluster autoscaler drains that
        node: without safe-to-evict protection or application-level replication, the local data is lost.
      </figcaption>
    </figure>
  );
}
