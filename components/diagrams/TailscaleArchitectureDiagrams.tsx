import type { ReactNode } from "react";

const colors = {
  ink: "#172b3a",
  muted: "#526777",
  line: "#7b919d",
  teal: "#0f766e",
  tealLight: "#e7f5f2",
  blue: "#315c8c",
  blueLight: "#edf3fb",
  amber: "#a85d12",
  amberLight: "#fff4e5",
  slate: "#64748b",
  slateLight: "#f1f5f9",
};

// core: code in the Tailscale repo. data: packet path. relay: relays.
// external: outside the system being described.
const tones = {
  core: { fill: colors.blueLight, accent: colors.blue },
  data: { fill: colors.tealLight, accent: colors.teal },
  relay: { fill: colors.amberLight, accent: colors.amber },
  external: { fill: colors.slateLight, accent: colors.slate },
} as const;

type Tone = keyof typeof tones;

function Box({
  x,
  y,
  w,
  h = 84,
  title,
  kind,
  lines = [],
  tone,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  title: string;
  kind?: string;
  lines?: string[];
  tone: Tone;
}) {
  const { fill, accent } = tones[tone];
  const cx = x + w / 2;
  const rows = 1 + (kind ? 1 : 0) + lines.length;
  const top = y + (h - (rows - 1) * 17) / 2 + 5;
  const linesTop = top + (kind ? 34 : 17);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="12" fill={fill} stroke={accent} strokeWidth="1.5" />
      <text x={cx} y={top} textAnchor="middle" fill={colors.ink} fontSize="15" fontWeight="700">{title}</text>
      {kind && (
        <text x={cx} y={top + 17} textAnchor="middle" fill={accent} fontSize="12" fontWeight="600">{kind}</text>
      )}
      {lines.map((line, i) => (
        <text key={line} x={cx} y={linesTop + i * 17} textAnchor="middle" fill={colors.muted} fontSize="13">{line}</text>
      ))}
    </g>
  );
}

function Edge({ d, id, both, dashed }: { d: string; id: string; both?: boolean; dashed?: boolean }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={colors.line}
      strokeWidth="1.75"
      strokeDasharray={dashed ? "5 4" : undefined}
      markerStart={both ? `url(#${id}-arrow)` : undefined}
      markerEnd={`url(#${id}-arrow)`}
    />
  );
}

function Label({ x, y, lines, anchor = "middle" }: { x: number; y: number; lines: string[]; anchor?: "start" | "middle" | "end" }) {
  return (
    <>
      {lines.map((line, i) => (
        <text key={line} x={x} y={y + i * 15} textAnchor={anchor} fill={colors.ink} fontSize="13">{line}</text>
      ))}
    </>
  );
}

function Boundary({ x, y, w, h, label }: { x: number; y: number; w: number; h: number; label: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="16" fill="none" stroke={colors.slate} strokeWidth="1.25" strokeDasharray="6 5" />
      <text x={x + 16} y={y + 22} fill={colors.slate} fontSize="12" fontWeight="700" letterSpacing="1">{label}</text>
    </g>
  );
}

function Diagram({
  id,
  eyebrow,
  summary,
  description,
  height,
  children,
}: {
  id: string;
  eyebrow: string;
  summary: string;
  description: string;
  height: number;
  children: ReactNode;
}) {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">{eyebrow}</p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">{summary}</p>
      </div>
      <div className="overflow-x-auto px-2 py-4">
        <svg
          aria-labelledby={`${id}-title ${id}-description`}
          className="mx-auto block h-auto min-w-[700px] max-w-full"
          role="img"
          viewBox={`14 0 932 ${height}`}
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id={`${id}-title`}>{summary}</title>
          <desc id={`${id}-description`}>{description}</desc>
          <defs>
            <marker id={`${id}-arrow`} markerWidth="9" markerHeight="9" refX="7.5" refY="4.5" orient="auto-start-reverse" markerUnits="userSpaceOnUse">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
          </defs>
          {children}
        </svg>
      </div>
    </figure>
  );
}

export function TailscaleContextDiagram() {
  const id = "ts-context";
  return (
    <Diagram
      id={id}
      eyebrow="C4 level 1: system context"
      summary="The coordination service introduces nodes to each other. Traffic then flows between nodes, directly or through a relay."
      description="A user runs applications on a Tailscale node. An admin sets policy in the coordination service, which delegates sign-in to an identity provider. The node registers with the coordination service and streams a network map from it. The node exchanges WireGuard traffic directly with a peer node, falls back to the DERP relay fleet, which forwards to the peer, and uploads client logs to a log service."
      height={530}
    >
      <Box x={40} y={30} w={220} title="User" kind="Person" lines={["Uses apps on a device"]} tone="external" />
      <Box x={370} y={30} w={220} title="Coordination service" kind="Hosted, not in this repo" lines={["Keys, policy, network map"]} tone="external" />
      <Box x={700} y={30} w={220} title="Tailnet admin" kind="Person" lines={["Writes the access policy"]} tone="external" />
      <Box x={370} y={215} w={220} h={100} title="Tailscale node" kind="Client code in this repo" lines={["Encrypts, routes, and", "enforces policy locally"]} tone="core" />
      <Box x={700} y={223} w={220} title="Identity provider" kind="External" lines={["Authenticates people"]} tone="external" />
      <Box x={40} y={415} w={220} title="DERP relay fleet" kind="Server code in this repo" lines={["Forwards ciphertext, serves STUN"]} tone="relay" />
      <Box x={370} y={415} w={220} title="Peer node" kind="Same client" lines={["Filters what it receives"]} tone="core" />
      <Box x={700} y={415} w={220} title="Log service" kind="Hosted" lines={["Receives client logs"]} tone="external" />

      <Edge id={id} d="M150 114V265H370" />
      <Label x={162} y={184} lines={["Sends IP traffic"]} anchor="start" />
      <Edge id={id} d="M700 58H590" />
      <Label x={645} y={50} lines={["Policy"]} />
      <Edge id={id} d="M590 94H645V265H700" />
      <Label x={655} y={184} lines={["Delegates sign-in"]} anchor="start" />
      <Edge id={id} d="M480 215V114" both />
      <Label x={470} y={158} lines={["Registers, streams", "map over Noise"]} anchor="end" />
      <Edge id={id} d="M480 315V415" both />
      <Label x={490} y={384} lines={["WireGuard", "over UDP"]} anchor="start" />
      <Edge id={id} d="M410 315V355H150V415" both />
      <Label x={162} y={347} lines={["WireGuard and disco over TLS"]} anchor="start" />
      <Edge id={id} d="M260 457H370" both />
      <Label x={315} y={449} lines={["Relays"]} />
      <Edge id={id} d="M550 315V355H810V415" />
      <Label x={798} y={347} lines={["Uploads logs"]} anchor="end" />
    </Diagram>
  );
}

export function TailscaleContainerDiagram() {
  const id = "ts-container";
  return (
    <Diagram
      id={id}
      eyebrow="C4 level 2: containers"
      summary="One daemon owns the node. Every user interface is a client of its local HTTP API."
      description="On the device, the tailscale CLI and the GUI or web client call tailscaled through the LocalAPI. tailscaled exchanges packets with, and configures, the operating system network stack, and persists keys and preferences in a state store. Outside the device it connects to the coordination server over Noise, to a derper relay over TLS, to a peer relay over UDP with Geneve headers, and to another node or tsnet program over WireGuard."
      height={550}
    >
      <Boundary x={20} y={20} w={500} h={510} label="ONE DEVICE" />
      <Box x={40} y={70} w={150} title="tailscale" kind="CLI, Go" lines={["up, status, ping"]} tone="core" />
      <Box x={40} y={220} w={150} title="GUI or web client" kind="Platform wrapper" lines={["Watches state"]} tone="core" />
      <Box x={310} y={70} w={190} h={234} title="tailscaled" kind="Daemon, Go" lines={["Control client", "State machine", "WireGuard engine", "Packet filter", "NAT traversal"]} tone="core" />
      <Box x={40} y={415} w={190} title="OS network stack" kind="Kernel and resolver" lines={["TUN, routes, firewall, DNS"]} tone="external" />
      <Box x={270} y={415} w={150} title="State store" kind="File, Secret, SSM" lines={["Keys and prefs"]} tone="external" />

      <Box x={710} y={30} w={230} title="Coordination server" kind="Hosted, not in this repo" lines={["Streams map responses"]} tone="external" />
      <Box x={710} y={150} w={230} title="derper" kind="DERP server, Go" lines={["Regional relay and STUN"]} tone="relay" />
      <Box x={710} y={270} w={230} title="Peer relay" kind="tailscaled with relay enabled" lines={["UDP relay inside the tailnet"]} tone="relay" />
      <Box x={710} y={415} w={230} title="Peer node" kind="tailscaled or a tsnet program" lines={["tsnet runs the node in-process"]} tone="core" />

      <Edge id={id} d="M190 112H310" />
      <Label x={250} y={104} lines={["LocalAPI"]} />
      <Edge id={id} d="M190 262H310" />
      <Label x={250} y={254} lines={["LocalAPI"]} />
      <Edge id={id} d="M335 304V360H135V415" both />
      <Label x={147} y={352} lines={["Packets, routes, DNS"]} anchor="start" />
      <Edge id={id} d="M385 304V415" both />
      <Label x={377} y={394} lines={["Read, write"]} anchor="end" />
      <Edge id={id} d="M500 90H710" both />
      <Label x={615} y={82} lines={["HTTP/2 inside Noise"]} />
      <Edge id={id} d="M500 192H710" both />
      <Label x={615} y={184} lines={["DERP frames over TLS"]} />
      <Edge id={id} d="M500 292H710" both />
      <Label x={615} y={284} lines={["Geneve over UDP"]} />
      <Edge id={id} d="M470 304V457H710" both />
      <Label x={615} y={449} lines={["WireGuard over UDP"]} />
    </Diagram>
  );
}

export function TailscaleComponentDiagram() {
  const id = "ts-component";
  return (
    <Diagram
      id={id}
      eyebrow="C4 level 3: components inside tailscaled"
      summary="LocalBackend turns desired state into engine configuration. Packets cross the teal components."
      description="ipnserver and localapi call LocalBackend, which exchanges state with controlclient and calls registered extensions. LocalBackend feeds nodeBackend and routemanager, which answer per-peer lookups for wgengine. LocalBackend reconfigures wgengine, which owns the router and DNS manager, the tstun wrapper and filter, wireguard-go, and magicsock. Packets move between the OS TUN device, tstun, wireguard-go, and magicsock, then to UDP or relays. Netstack attaches to tstun. The event bus, network monitor, and health tracker are cross-cutting."
      height={640}
    >
      {/* Steps down around netstack and the shared services, which also run in the daemon. */}
      <path d="M20 20H940V495H707V632H266V495H20Z" fill="none" stroke={colors.slate} strokeWidth="1.25" strokeDasharray="6 5" />
      <text x={36} y={42} fill={colors.slate} fontSize="12" fontWeight="700" letterSpacing="1">TAILSCALED</text>
      <Box x={50} y={60} w={200} title="ipnserver + localapi" kind="ipn/ipnserver, ipn/localapi" lines={["Local HTTP, caller identity"]} tone="core" />
      <Box x={370} y={60} w={220} title="LocalBackend" kind="ipn/ipnlocal" lines={["State machine and glue"]} tone="core" />
      <Box x={710} y={60} w={200} title="controlclient" kind="control/controlclient" lines={["Login, map stream, deltas"]} tone="core" />
      <Box x={50} y={210} w={200} title="Extensions" kind="feature/*, ipn/ipnext" lines={["SSH, relay, Taildrop, …"]} tone="core" />
      <Box x={370} y={210} w={220} title="userspaceEngine" kind="wgengine" lines={["Owns the data plane"]} tone="core" />
      <Box x={710} y={210} w={200} title="nodeBackend" kind="with net/routemanager" lines={["Live peers and prefixes"]} tone="core" />

      <Box x={50} y={370} w={190} title="Router + DNS manager" kind="wgengine/router, net/dns" lines={["Programs the OS"]} tone="core" />
      <Box x={275} y={370} w={190} title="tstun.Wrapper" kind="net/tstun, wgengine/filter" lines={["Filter, NAT, intercepts"]} tone="data" />
      <Box x={500} y={370} w={190} title="wireguard-go" kind="Tailscale fork" lines={["Encrypt, decrypt, sessions"]} tone="data" />
      <Box x={725} y={370} w={190} title="magicsock.Conn" kind="wgengine/magicsock" lines={["Chooses the path"]} tone="data" />

      <Box x={50} y={535} w={190} title="OS network stack" kind="External" lines={["TUN, routes, resolver"]} tone="external" />
      <Box x={275} y={535} w={190} title="netstack" kind="gVisor, in-process" lines={["Userspace TCP/IP"]} tone="data" />
      <Box x={500} y={535} w={190} title="Cross-cutting" kind="Used throughout" lines={["eventbus, netmon, health"]} tone="core" />
      <Box x={725} y={535} w={190} title="Network paths" kind="External" lines={["Direct UDP, relay, DERP"]} tone="external" />

      <Edge id={id} d="M250 102H370" />
      <Label x={310} y={94} lines={["Prefs, status"]} />
      <Edge id={id} d="M590 102H710" both />
      <Label x={650} y={94} lines={["Map, hostinfo"]} />
      <Edge id={id} d="M400 144V177H150V210" both />
      <Label x={275} y={169} lines={["Hooks"]} />
      <Edge id={id} d="M480 144V210" />
      <Label x={490} y={196} lines={["Reconfig"]} anchor="start" />
      <Edge id={id} d="M560 144V177H810V210" />
      <Label x={690} y={169} lines={["Applies map deltas"]} />
      <Edge id={id} d="M590 252H710" both />
      <Label x={650} y={244} lines={["Peer lookups"]} />

      <path d="M480 294V332" fill="none" stroke={colors.line} strokeWidth="1.75" />
      <Edge id={id} d="M480 332H145V370" />
      <Edge id={id} d="M480 332H370V370" />
      <Edge id={id} d="M480 332H595V370" />
      <Edge id={id} d="M480 332H820V370" />
      <Label x={490} y={322} lines={["Creates and configures"]} anchor="start" />

      <Edge id={id} d="M145 454V535" />
      <Edge id={id} d="M240 577H257V412H275" both />
      <Edge id={id} d="M370 454V535" both />
      <Edge id={id} d="M465 412H500" both />
      <Edge id={id} d="M690 412H725" both />
      <Edge id={id} d="M820 454V535" both />
    </Diagram>
  );
}

const outbound = [
  { title: "Application", lines: ["Connects to a", "100.x address"], tone: "external" },
  { title: "OS route", lines: ["Sends it to the", "TUN device"], tone: "external" },
  { title: "tstun", lines: ["Intercepts, then", "records the flow"], tone: "data" },
  { title: "wireguard-go", lines: ["Finds the peer,", "encrypts"], tone: "data" },
  { title: "magicsock", lines: ["Picks direct,", "relay, or DERP"], tone: "data" },
  { title: "Network", lines: ["Carries", "ciphertext"], tone: "relay" },
] as const;

const inbound = [
  { title: "Application", lines: ["Receives a", "normal socket"], tone: "external" },
  { title: "OS or netstack", lines: ["Delivers the", "packet"], tone: "external" },
  { title: "tstun", lines: ["Applies the ACL,", "default deny"], tone: "data" },
  { title: "wireguard-go", lines: ["Decrypts, checks", "source address"], tone: "data" },
  { title: "magicsock", lines: ["Splits STUN, disco", "and WireGuard"], tone: "data" },
  { title: "Network", lines: ["Carries", "ciphertext"], tone: "relay" },
] as const;

export function TailscalePacketPathDiagram() {
  const id = "ts-packet";
  const w = 134;
  const step = 156;
  const x0 = 23;
  return (
    <Diagram
      id={id}
      eyebrow="Dynamic view: one packet"
      summary="The sender chooses the path. The receiver decides whether the packet is allowed."
      description="Outbound, left to right: the application, the OS route, tstun, wireguard-go, magicsock, and the network. Inbound, right to left: the network, magicsock, which separates STUN, disco, and WireGuard packets, wireguard-go, which decrypts and checks the source address, tstun, which applies the access policy with default deny, the OS or netstack, and the application."
      height={330}
    >
      <text x={x0} y={30} fill={colors.slate} fontSize="12" fontWeight="700" letterSpacing="1">OUTBOUND, ON THE SENDER</text>
      <text x={x0} y={190} fill={colors.slate} fontSize="12" fontWeight="700" letterSpacing="1">INBOUND, ON THE RECEIVER</text>
      {outbound.map((box, i) => (
        <g key={box.title}>
          <Box x={x0 + i * step} y={45} w={w} title={box.title} lines={[...box.lines]} tone={box.tone} />
          {i > 0 && <Edge id={id} d={`M${x0 + i * step - (step - w)} 87H${x0 + i * step}`} />}
        </g>
      ))}
      {inbound.map((box, i) => (
        <g key={box.title}>
          <Box x={x0 + i * step} y={205} w={w} title={box.title} lines={[...box.lines]} tone={box.tone} />
          {i > 0 && <Edge id={id} d={`M${x0 + i * step} 247H${x0 + i * step - (step - w)}`} />}
        </g>
      ))}
      <Edge id={id} d={`M${x0 + 5 * step + w / 2} 129V205`} />
      <Label x={x0} y={316} lines={["An app embedded with tsnet uses netstack in place of the OS route and TUN device."]} anchor="start" />
    </Diagram>
  );
}

export function TailscalePathUpgradeDiagram() {
  const id = "ts-upgrade";
  const a = 150;
  const derp = 480;
  const b = 810;
  return (
    <Diagram
      id={id}
      eyebrow="Dynamic view: from relay to direct"
      summary="Traffic starts on DERP while both sides probe for a direct UDP path."
      description="Sequence between node A, B's home DERP region, and node B. First A sends WireGuard packets through DERP to B. Second, A sends disco pings to B's known endpoints, which opens A's NAT. Third, A sends CallMeMaybe with its endpoints through DERP to B. Fourth, B pings A's endpoints directly. Fifth, A and B answer with pongs that confirm the path. Sixth, WireGuard packets move to direct UDP while pings every three seconds keep it trusted."
      height={510}
    >
      {[a, derp, b].map((x) => (
        <line key={x} x1={x} y1={104} x2={x} y2={490} stroke={colors.slate} strokeWidth="1.25" strokeDasharray="4 5" />
      ))}
      <Box x={a - 100} y={20} w={200} title="Node A" kind="Has traffic to send" tone="core" />
      <Box x={derp - 110} y={20} w={220} title="DERP" kind="B's home region" tone="relay" />
      <Box x={b - 100} y={20} w={200} title="Node B" kind="Behind a NAT" tone="core" />

      <Label x={(a + derp) / 2} y={142} lines={["1. WireGuard packets"]} />
      <Edge id={id} d={`M${a} 150H${derp}`} />
      <Edge id={id} d={`M${derp} 150H${b}`} />

      <Label x={(a + derp) / 2} y={202} lines={["2. Disco pings to B's endpoints (opens A's NAT)"]} />
      <Edge id={id} d={`M${a} 210H715`} dashed />
      <Label x={724} y={214} lines={["may drop"]} anchor="start" />

      <Label x={(a + derp) / 2} y={262} lines={["3. CallMeMaybe with A's endpoints"]} />
      <Edge id={id} d={`M${a} 270H${derp}`} />
      <Edge id={id} d={`M${derp} 270H${b}`} />

      <Label x={(derp + b) / 2} y={322} lines={["4. Disco pings to A's endpoints"]} />
      <Edge id={id} d={`M${b} 330H${a}`} dashed />

      <Label x={(a + derp) / 2} y={382} lines={["5. Pongs confirm the path"]} />
      <Edge id={id} d={`M${a} 390H${b}`} both dashed />

      <Label x={(a + derp) / 2} y={442} lines={["6. WireGuard moves to direct UDP"]} />
      <path d={`M${a + 8} 450H${b - 8}`} fill="none" stroke={colors.teal} strokeWidth="3.5" />
      <Label x={(derp + b) / 2} y={470} lines={["Pinged every 3 s, trusted for 6.5 s"]} />
    </Diagram>
  );
}

export function TailscaleLabTopologyDiagram() {
  const id = "ts-lab";
  return (
    <Diagram
      id={id}
      eyebrow="Lab: one container, no outside network"
      summary="Each box is a Linux network namespace. The NAT routers let replies in but block unsolicited traffic."
      description="Node a sits behind NAT A and node b sits behind NAT B. Both NATs connect to a simulated internet, which also hosts the coordination server, two DERP regions, and a node with a public address that can act as a peer relay."
      height={325}
    >
      <Box x={40} y={30} w={200} title="Coordination" kind="Headscale" lines={["Stopped in the bug test"]} tone="external" />
      <Box x={265} y={30} w={200} title="DERP region 1" kind="derper" lines={["Relay and STUN"]} tone="relay" />
      <Box x={490} y={30} w={200} title="DERP region 2" kind="derper" lines={["Relay and STUN"]} tone="relay" />
      <Box x={715} y={30} w={200} title="Public node" kind="tailscaled" lines={["Optional peer relay"]} tone="relay" />
      <path d="M100 165H860" fill="none" stroke={colors.slate} strokeWidth="3" />
      <Label x={480} y={188} lines={["Simulated internet, 203.0.113.0/24"]} />
      {[140, 365, 590, 815].map((x) => (
        <path key={x} d={`M${x} 114V165`} fill="none" stroke={colors.line} strokeWidth="1.75" />
      ))}
      <Box x={40} y={220} w={150} title="Node a" kind="tailscaled" lines={["Sends traffic"]} tone="core" />
      <Box x={250} y={220} w={180} title="NAT A" kind="iptables" lines={["Stable address"]} tone="external" />
      <Box x={530} y={220} w={180} title="NAT B" kind="iptables" lines={["Its public IP changes"]} tone="external" />
      <Box x={770} y={220} w={150} title="Node b" kind="tailscaled" lines={["Replies"]} tone="core" />
      <path d="M190 262H250M710 262H770M340 220V165M620 220V165" fill="none" stroke={colors.line} strokeWidth="1.75" />
    </Diagram>
  );
}

export function TailscaleStarvationDiagram() {
  const id = "ts-starve";
  const a = 130;
  const derp = 480;
  const b = 830;
  return (
    <Diagram
      id={id}
      eyebrow="The loop, after b's public IP changes"
      summary="Node a's messages keep resetting b's ping timers, so b never sends the one message a needs."
      description="Sequence between node a, DERP, and node b. First, a pings b's old address and the ping is lost. Second, a sends CallMeMaybe through DERP to b. Third, b resets its ping timers and pings a from its new address, but a's NAT drops the ping because a has not sent anything to that address. Fourth, b's own discovery finds that it pinged moments ago, so it skips sending its own CallMeMaybe. The loop repeats, and a never learns b's new address."
      height={440}
    >
      {[a, derp, b].map((x) => (
        <line key={x} x1={x} y1={104} x2={x} y2={380} stroke={colors.slate} strokeWidth="1.25" strokeDasharray="4 5" />
      ))}
      <Box x={a - 100} y={20} w={200} title="Node a" kind="Knows b's old address" tone="core" />
      <Box x={derp - 100} y={20} w={200} title="DERP" kind="Still carries traffic" tone="relay" />
      <Box x={b - 100} y={20} w={200} title="Node b" kind="Has a new public IP" tone="core" />
      <Label x={a + 14} y={142} lines={["1. Disco ping to b's old address"]} anchor="start" />
      <Edge id={id} d={`M${a} 150H650`} dashed />
      <Label x={660} y={154} lines={["lost"]} anchor="start" />
      <Label x={a + 14} y={207} lines={["2. CallMeMaybe with a's endpoints"]} anchor="start" />
      <Edge id={id} d={`M${a} 215H${derp}`} />
      <Edge id={id} d={`M${derp} 215H${b}`} />
      <Label x={b - 14} y={272} lines={["3. Resets its ping timers, pings a"]} anchor="end" />
      <Edge id={id} d={`M${b} 280H300`} dashed />
      <Label x={290} y={284} lines={["dropped by a's NAT"]} anchor="end" />
      <rect x={500} y={312} width={316} height={50} rx="10" fill={colors.amberLight} stroke={colors.amber} strokeWidth="1.5" />
      <Label x={658} y={333} lines={["4. Own discovery: pinged under 5 s ago,", "so no CallMeMaybe is sent"]} />
      <Label x={480} y={400} lines={["Repeats each time a sends another CallMeMaybe"]} />
    </Diagram>
  );
}
