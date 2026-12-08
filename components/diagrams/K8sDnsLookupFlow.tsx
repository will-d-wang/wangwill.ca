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
};

function Box({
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
  detail: string;
  fill: string;
  accent: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={width} height="60" rx="10" fill={fill} stroke={accent} strokeOpacity=".4" />
      <text x={x + width / 2} y={y + 25} textAnchor="middle" fill={colors.ink} fontSize="12" fontWeight="700">
        {title}
      </text>
      <text x={x + width / 2} y={y + 42} textAnchor="middle" fill={colors.muted} fontSize="10">
        {detail}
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

export function K8sDnsLookupFlow() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">Pod DNS resolution</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">
          ndots:5 forces the whole search list before a bare name is ever tried as-is.
        </p>
      </div>
      <div className="overflow-x-auto px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="k8s-dns-title k8s-dns-description"
          className="mx-auto block h-auto min-w-[920px] max-w-full"
          role="img"
          viewBox="0 0 1180 280"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="k8s-dns-title">Pod DNS resolution through the search list before falling through to CoreDNS and upstream</title>
          <desc id="k8s-dns-description">
            A query for a name with fewer than five dots walks the pod&apos;s search list in order: the namespace
            suffix, the cluster service suffix, cluster.local, then the node&apos;s own search domains, querying
            CoreDNS at each step, before finally trying the bare name against an upstream resolver.
          </desc>
          <defs>
            <marker id="dns-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
          </defs>

          <Box x={20} y={30} width={140} title="Pod" detail="nslookup api.stripe.com" fill={colors.blueLight} accent={colors.blue} />
          <path id="dns-p1" d="M160 60H195" stroke={colors.line} strokeWidth="2" markerEnd="url(#dns-arrow)" fill="none" />
          <Traffic pathId="dns-p1" color={colors.blue} dur="1.2s" />

          <Box x={197} y={30} width={150} title="resolv.conf" detail="ndots 5, search list" fill={colors.blueLight} accent={colors.blue} />

          <path id="dns-p2" d="M272 90V120" stroke={colors.line} strokeWidth="2" markerEnd="url(#dns-arrow)" fill="none" />
          <Traffic pathId="dns-p2" color={colors.blue} dur="1.1s" begin="0.2s" />

          <text x="20" y="150" fill={colors.muted} fontSize="11" fontWeight="700">Search list, tried in order against CoreDNS:</text>

          <Box x={20} y={160} width={190} title="1. ns.svc.cluster.local" detail="namespace-scoped" fill={colors.tealLight} accent={colors.teal} />
          <path id="dns-s1" d="M210 190H235" stroke={colors.line} strokeWidth="2" markerEnd="url(#dns-arrow)" fill="none" />
          <Traffic pathId="dns-s1" color={colors.teal} dur="1s" begin="0.4s" />

          <Box x={237} y={160} width={180} title="2. svc.cluster.local" detail="cluster-scoped" fill={colors.tealLight} accent={colors.teal} />
          <path id="dns-s2" d="M417 190H442" stroke={colors.line} strokeWidth="2" markerEnd="url(#dns-arrow)" fill="none" />
          <Traffic pathId="dns-s2" color={colors.teal} dur="1s" begin="0.6s" />

          <Box x={444} y={160} width={150} title="3. cluster.local" detail="default domain" fill={colors.tealLight} accent={colors.teal} />
          <path id="dns-s3" d="M594 190H619" stroke={colors.line} strokeWidth="2" markerEnd="url(#dns-arrow)" fill="none" />
          <Traffic pathId="dns-s3" color={colors.teal} dur="1s" begin="0.8s" />

          <Box x={621} y={160} width={190} title="4. node search domain" detail="from kubelet / kubeadm" fill={colors.tealLight} accent={colors.teal} />

          <path id="dns-fail" d="M716 160V120" stroke={colors.line} strokeWidth="2" markerEnd="url(#dns-arrow)" fill="none" />
          <Traffic pathId="dns-fail" color={colors.rose} dur="1.4s" begin="1s" />
          <Box x={620} y={30} width={192} title="CoreDNS" detail="NXDOMAIN at each miss" fill={colors.blueLight} accent={colors.blue} />

          <path id="dns-external" d="M812 190H900" stroke={colors.amber} strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#dns-arrow)" fill="none" />
          <text x="820" y="178" fill={colors.amber} fontSize="10" fontWeight="700">only after all 4 fail</text>
          <Traffic pathId="dns-external" color={colors.amber} dur="1.3s" begin="1.3s" />

          <Box x={902} y={160} width={250} title="5. Bare name, upstream resolver" detail="api.stripe.com, 5th query total" fill={colors.amberLight} accent={colors.amber} />

          <text x="20" y="250" fill={colors.muted} fontSize="12">
            Fix: lower <tspan fontWeight="700">ndots</tspan> in dnsConfig, or append a trailing dot to external FQDNs, for
            call-heavy pods.
          </text>
        </svg>
      </div>
      <figcaption className="sr-only">
        A pod&apos;s DNS query walks the ndots-driven search list against CoreDNS, namespace suffix first, then cluster
        suffix, then cluster.local, then the node&apos;s own search domain, before trying the bare external name.
      </figcaption>
    </figure>
  );
}
