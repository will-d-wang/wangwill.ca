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
  width,
  children,
}: {
  id: string;
  eyebrow: string;
  summary: string;
  description: string;
  height: number;
  width?: number;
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
          viewBox={width ? `0 0 ${width} ${height}` : `14 0 932 ${height}`}
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id={`${id}-title`}>{summary}</title>
          <desc id={`${id}-description`}>{description}</desc>
          <defs>
            <marker id={`${id}-arrow`} markerWidth="9" markerHeight="9" refX="7.5" refY="4.5" orient="auto-start-reverse" markerUnits="userSpaceOnUse">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.line} />
            </marker>
            {(["blue", "teal"] as const).map((name) => (
              <marker key={name} id={`${id}-${name}`} markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto-start-reverse" markerUnits="userSpaceOnUse">
                <path d="M0 0 12 6 0 12Z" fill={colors[name]} />
              </marker>
            ))}
          </defs>
          {children}
        </svg>
      </div>
    </figure>
  );
}

// The architecture diagrams share one color code: blue lines carry control
// (keys, policy, setup), teal lines carry user traffic, dashed means relayed.
type Flow = "control" | "data" | "relayed" | "local";

const flows: Record<Flow, { color: string; width: number; marker: string; dash?: string }> = {
  control: { color: colors.blue, width: 2, marker: "blue" },
  data: { color: colors.teal, width: 3.5, marker: "teal" },
  relayed: { color: colors.teal, width: 2.5, marker: "teal", dash: "7 5" },
  local: { color: colors.line, width: 1.75, marker: "arrow" },
};

function FlowLine({ id, d, flow, both }: { id: string; d: string; flow: Flow; both?: boolean }) {
  const { color, width, marker, dash } = flows[flow];
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeDasharray={dash}
      markerStart={both ? `url(#${id}-${marker})` : undefined}
      markerEnd={`url(#${id}-${marker})`}
    />
  );
}

const bandTones = {
  control: { fill: "#f4f8fd", stroke: "#b9cde6", text: colors.blue },
  data: { fill: "#f0faf7", stroke: "#a9d8cf", text: colors.teal },
  relay: { fill: "#fffaf2", stroke: "#ecd0a8", text: colors.amber },
} as const;

function Band({
  x = 10,
  y,
  w = 740,
  h,
  title,
  note,
  tone,
}: {
  x?: number;
  y: number;
  w?: number;
  h: number;
  title: string;
  note?: string;
  tone: keyof typeof bandTones;
}) {
  const { fill, stroke, text } = bandTones[tone];
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="16" fill={fill} stroke={stroke} strokeWidth="1.5" />
      <text x={x + w / 2} y={y + 25} textAnchor="middle" fill={text} fontSize="14" fontWeight="700" letterSpacing="1">{title}</text>
      {note && <text x={x + w / 2} y={y + 44} textAnchor="middle" fill={colors.ink} fontSize="14">{note}</text>}
    </g>
  );
}

// Text with a halo, so a line passing behind it stays out of the letters.
function Caption({ x, y, text, halo = "#ffffff", bold, anchor = "middle" }: { x: number; y: number; text: string; halo?: string; bold?: boolean; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fill={colors.ink} fontSize="14" fontWeight={bold ? 700 : 400} stroke={halo} strokeWidth="6" strokeLinejoin="round" paintOrder="stroke">{text}</text>
  );
}

function Legend({ id, y, items }: { id: string; y: number; items: { flow: Flow; text: string; x: number }[] }) {
  return (
    <>
      {items.map(({ flow, text, x }) => (
        <g key={text}>
          <FlowLine id={id} d={`M${x} ${y - 5}H${x + 38}`} flow={flow} />
          <text x={x + 47} y={y} fill={colors.ink} fontSize="13">{text}</text>
        </g>
      ))}
    </>
  );
}

const planeLegend: { flow: Flow; text: string; x: number }[] = [
  { flow: "control", text: "Control: keys and policy", x: 24 },
  { flow: "data", text: "Your traffic, direct", x: 285 },
  { flow: "relayed", text: "Your traffic, through a relay", x: 505 },
];

export function TailscaleContextDiagram() {
  const id = "ts-context";
  return (
    <Diagram
      id={id}
      width={760}
      eyebrow="C4 level 1: system context"
      summary="The control plane decides who may connect. The data plane carries the traffic."
      description="Two planes. In the control plane, an admin writes policy to the coordination service, which uses an identity provider for sign-in. The coordination service sends keys, policy, and peer lists to both devices, and they report their addresses to it. In the data plane, device A and device B exchange WireGuard traffic directly over UDP. Until a direct path works, the traffic goes through a DERP relay, which cannot decrypt it."
      height={640}
    >
      <Band y={10} h={190} tone="control" title="CONTROL PLANE" note="Decides who may connect. Never carries your traffic." />
      <Box x={30} y={80} w={180} h={96} title="Admin" kind="Person" lines={["Writes access policy"]} tone="external" />
      <Box x={275} y={80} w={210} h={96} title="Coordination service" kind="Run by Tailscale" lines={["Shares keys and policy"]} tone="core" />
      <Box x={550} y={80} w={180} h={96} title="Identity provider" kind="Google, Okta, …" lines={["Signs people in"]} tone="external" />
      <FlowLine id={id} d="M210 128H275" flow="control" />
      <Label x={242} y={119} lines={["Policy"]} />
      <FlowLine id={id} d="M485 128H550" flow="control" />
      <Label x={517} y={119} lines={["Sign-in"]} />

      <Band y={300} h={300} tone="data" title="DATA PLANE" note="Carries your traffic, encrypted end to end." />
      <FlowLine id={id} d="M310 176V250H120V370" flow="control" both />
      <Label x={215} y={241} lines={["Keys, policy, peer list"]} />
      <Label x={215} y={269} lines={["Reports its addresses"]} />
      <FlowLine id={id} d="M450 176V250H640V370" flow="control" both />
      <Label x={545} y={241} lines={["Keys, policy, peer list"]} />
      <Label x={545} y={269} lines={["Reports its addresses"]} />

      <Box x={30} y={370} w={180} h={96} title="Device A" kind="Tailscale node" lines={["Encrypts, picks a path"]} tone="data" />
      <Box x={550} y={370} w={180} h={96} title="Device B" kind="Tailscale node" lines={["Decrypts, checks policy"]} tone="data" />
      <FlowLine id={id} d="M210 418H550" flow="data" both />
      <Caption x={380} y={403} text="Direct: WireGuard over UDP" halo={bandTones.data.fill} bold />

      <Box x={275} y={490} w={210} h={92} title="DERP relay" kind="Used until direct works" lines={["Cannot decrypt traffic"]} tone="relay" />
      <FlowLine id={id} d="M120 466V536H275" flow="relayed" both />
      <Label x={200} y={526} lines={["Relayed over TLS"]} />
      <FlowLine id={id} d="M640 466V536H485" flow="relayed" both />
      <Label x={560} y={526} lines={["Relayed over TLS"]} />
      <Legend id={id} y={627} items={planeLegend} />
    </Diagram>
  );
}

export function TailscaleContainerDiagram() {
  const id = "ts-container";
  return (
    <Diagram
      id={id}
      width={760}
      eyebrow="C4 level 2: containers"
      summary="One background program, tailscaled, does all the work. Everything else talks to it."
      description="On your device, the tailscale command line and the desktop app call tailscaled through its LocalAPI. tailscaled saves keys and preferences in a state store and exchanges packets with the operating system network stack. Outside the device, it talks to the coordination server using HTTP/2 inside Noise. It reaches peers in order of preference: directly with WireGuard over UDP, through a peer relay using Geneve over UDP, or through a DERP relay over TLS."
      height={545}
    >
      <Boundary x={10} y={10} w={410} h={490} label="YOUR DEVICE" />
      <Box x={28} y={50} w={160} h={86} title="tailscale" kind="Command line" lines={["up, status, ping"]} tone="external" />
      <Box x={28} y={160} w={160} h={86} title="Desktop app" kind="GUI or web client" lines={["Shows state"]} tone="external" />
      <Box x={28} y={284} w={160} h={86} title="State store" kind="File or secret" lines={["Survives restarts"]} tone="external" />
      <Box x={28} y={394} w={160} h={86} title="OS network" kind="TUN, routes, DNS" lines={["Where apps connect"]} tone="external" />
      <Box x={272} y={50} w={132} h={430} title="tailscaled" kind="Daemon" lines={["Fetches the map", "Checks policy", "Encrypts", "Picks a path"]} tone="core" />
      <FlowLine id={id} d="M188 93H272" flow="local" />
      <Label x={230} y={84} lines={["LocalAPI"]} />
      <FlowLine id={id} d="M188 203H272" flow="local" />
      <Label x={230} y={194} lines={["LocalAPI"]} />
      <FlowLine id={id} d="M188 327H272" flow="local" both />
      <Label x={230} y={318} lines={["Keys"]} />
      <FlowLine id={id} d="M188 437H272" flow="data" both />
      <Label x={230} y={425} lines={["Packets"]} />

      <Band x={545} y={10} w={205} h={136} tone="control" title="CONTROL PLANE" />
      <Box x={557} y={48} w={181} h={86} title="Coordination server" kind="Run by Tailscale" lines={["Streams the map"]} tone="core" />
      <Band x={545} y={160} w={205} h={340} tone="data" title="DATA PLANE" />
      <Box x={557} y={198} w={181} h={86} title="1. Direct to peer" kind="Another node" lines={["Preferred"]} tone="data" />
      <Box x={557} y={300} w={181} h={86} title="2. Peer relay" kind="A node you run" lines={["If direct fails"]} tone="relay" />
      <Box x={557} y={402} w={181} h={86} title="3. DERP relay" kind="derper server" lines={["Last resort"]} tone="relay" />
      <FlowLine id={id} d="M404 91H557" flow="control" both />
      <Caption x={482} y={80} text="HTTP/2 in Noise" />
      <FlowLine id={id} d="M404 241H557" flow="data" both />
      <Caption x={482} y={228} text="WireGuard, UDP" />
      <FlowLine id={id} d="M404 343H557" flow="relayed" both />
      <Caption x={482} y={331} text="Geneve, UDP" />
      <FlowLine id={id} d="M404 445H557" flow="relayed" both />
      <Caption x={482} y={433} text="DERP, TLS" />
      <Legend id={id} y={531} items={planeLegend} />
    </Diagram>
  );
}

export function TailscaleComponentDiagram() {
  const id = "ts-component";
  const w = 128;
  const flow = [
    { x: 10, title: "OS network", kind: "Outside tailscaled", line: "Apps send here", tone: "external" },
    { x: 163, title: "tstun", kind: "net/tstun", line: "Filters packets", tone: "data" },
    { x: 316, title: "wireguard-go", kind: "Tailscale fork", line: "Encrypts, decrypts", tone: "data" },
    { x: 469, title: "magicsock", kind: "wgengine/magicsock", line: "Picks the path", tone: "data" },
    { x: 622, title: "Network", kind: "Outside tailscaled", line: "Direct or relay", tone: "external" },
  ] as const;
  return (
    <Diagram
      id={id}
      width={760}
      eyebrow="C4 level 3: components inside tailscaled"
      summary="The top half decides what should happen. The bottom half moves packets."
      description="In the control half, the LocalAPI passes user commands to LocalBackend, and controlclient exchanges the network map with it. LocalBackend sends map changes to nodeBackend and configuration to userspaceEngine. The engine looks up peers in nodeBackend, passes routes and DNS to the router and DNS manager, which programs the operating system, and configures the data half. In the data half, packets move both ways between the OS network, tstun, wireguard-go, magicsock, and the network."
      height={580}
    >
      <Band y={10} h={305} tone="control" title="DECIDES: CONTROL SIDE" />
      <Box x={28} y={50} w={190} h={90} title="LocalAPI" kind="ipn/localapi" lines={["Commands from the user"]} tone="core" />
      <Box x={285} y={50} w={190} h={90} title="LocalBackend" kind="ipn/ipnlocal" lines={["Combines both into state"]} tone="core" />
      <Box x={542} y={50} w={190} h={90} title="controlclient" kind="control/controlclient" lines={["Map from the server"]} tone="core" />
      <FlowLine id={id} d="M218 95H285" flow="control" />
      <Label x={251} y={86} lines={["Prefs"]} />
      <FlowLine id={id} d="M542 95H475" flow="control" both />
      <Label x={508} y={86} lines={["Map"]} />

      <Box x={28} y={208} w={190} h={90} title="Router + DNS" kind="wgengine/router, net/dns" lines={["Programs the OS"]} tone="core" />
      <Box x={285} y={208} w={190} h={90} title="userspaceEngine" kind="wgengine" lines={["Applies the config"]} tone="core" />
      <Box x={542} y={208} w={190} h={90} title="nodeBackend" kind="with net/routemanager" lines={["Live peers and routes"]} tone="core" />
      <FlowLine id={id} d="M360 140V208" flow="control" />
      <Label x={350} y={179} lines={["Config"]} anchor="end" />
      <FlowLine id={id} d="M430 140V174H637V208" flow="control" />
      <Label x={535} y={165} lines={["Map changes"]} />
      <FlowLine id={id} d="M285 253H218" flow="control" />
      <Label x={251} y={244} lines={["Routes"]} />
      <FlowLine id={id} d="M475 253H542" flow="control" />
      <Label x={508} y={244} lines={["Lookup"]} />

      <Band x={150} y={375} w={460} h={148} tone="data" title="MOVES PACKETS: DATA SIDE" />
      <FlowLine id={id} d="M74 298V416" flow="control" />
      <Label x={84} y={350} lines={["Sets routes"]} anchor="start" />
      <FlowLine id={id} d="M380 298V375" flow="control" />
      <Label x={391} y={350} lines={["Creates and configures"]} anchor="start" />
      {flow.map((box, i) => (
        <g key={box.title}>
          <Box x={box.x} y={416} w={w} h={90} title={box.title} kind={box.kind} lines={[box.line]} tone={box.tone} />
          {i > 0 && <FlowLine id={id} d={`M${box.x - 25} 461H${box.x}`} flow="data" both />}
        </g>
      ))}
      <Legend
        id={id}
        y={561}
        items={[
          { flow: "control", text: "Control: settings and state", x: 150 },
          { flow: "data", text: "Your packets, both ways", x: 420 },
        ]}
      />
    </Diagram>
  );
}

const sending = [
  { title: "1. App sends", kind: "Your app", line: "To a 100.x address", tone: "external" },
  { title: "2. OS routes", kind: "TUN device", line: "Hands it over", tone: "external" },
  { title: "3. Record", kind: "tstun", line: "Notes UDP flows", tone: "data" },
  { title: "4. Encrypt", kind: "wireguard-go", line: "For that peer only", tone: "data" },
  { title: "5. Pick path", kind: "magicsock", line: "Direct or relay", tone: "data" },
] as const;

const receiving = [
  { title: "6. Sort", kind: "magicsock", line: "Is it WireGuard?", tone: "data" },
  { title: "7. Decrypt", kind: "wireguard-go", line: "Checks source IP", tone: "data" },
  { title: "8. Allow?", kind: "tstun", line: "Drops by default", tone: "relay" },
  { title: "9. OS delivers", kind: "TUN device", line: "A normal packet", tone: "external" },
  { title: "10. App gets it", kind: "Peer's app", line: "Nothing special", tone: "external" },
] as const;

export function TailscalePacketPathDiagram() {
  const id = "ts-packet";
  const w = 130;
  const step = 148;
  const x0 = 19;
  return (
    <Diagram
      id={id}
      width={760}
      eyebrow="Dynamic view: one packet"
      summary="Follow the numbers. The sender picks the path; the receiver decides whether to allow the packet."
      description="On the sender: one, the app sends to a 100.x address. Two, the OS routes it to the TUN device. Three, tstun records UDP flows. Four, wireguard-go encrypts it for the peer. Five, magicsock picks a direct or relayed path. The encrypted packet crosses the internet. On the receiver: six, magicsock sorts WireGuard from other packets. Seven, wireguard-go decrypts it and checks the source address. Eight, tstun applies the access policy and drops by default. Nine, the OS delivers it. Ten, the app receives it."
      height={455}
    >
      <Boundary x={10} y={10} w={740} h={142} label="SENDER" />
      {sending.map((box, i) => (
        <g key={box.title}>
          <Box x={x0 + i * step} y={46} w={w} h={92} title={box.title} kind={box.kind} lines={[box.line]} tone={box.tone} />
          {i > 0 && <FlowLine id={id} d={`M${x0 + i * step - (step - w)} 92H${x0 + i * step}`} flow={i > 3 ? "data" : "local"} />}
        </g>
      ))}
      <FlowLine id={id} d="M676 138V190" flow="data" />
      <rect x={10} y={190} width={740} height={50} rx="12" fill={colors.teal} />
      <text x={380} y={221} textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="700">Internet: only encrypted packets here, whether direct or relayed</text>
      <FlowLine id={id} d="M84 240V314" flow="data" />
      <Boundary x={10} y={278} w={740} h={142} label="" />
      <text x={734} y={300} textAnchor="end" fill={colors.slate} fontSize="12" fontWeight="700" letterSpacing="1">RECEIVER</text>
      {receiving.map((box, i) => (
        <g key={box.title}>
          <Box x={x0 + i * step} y={314} w={w} h={92} title={box.title} kind={box.kind} lines={[box.line]} tone={box.tone} />
          {i > 0 && <FlowLine id={id} d={`M${x0 + i * step - (step - w)} 360H${x0 + i * step}`} flow={i < 2 ? "data" : "local"} />}
        </g>
      ))}
      <Legend
        id={id}
        y={443}
        items={[
          { flow: "local", text: "Readable packet, on the device", x: 130 },
          { flow: "data", text: "Encrypted packet", x: 430 },
        ]}
      />
    </Diagram>
  );
}

export function TailscalePathUpgradeDiagram() {
  const id = "ts-upgrade";
  const a = 110;
  const derp = 380;
  const b = 650;
  return (
    <Diagram
      id={id}
      width={760}
      eyebrow="Dynamic view: from relay to direct"
      summary="Traffic starts on the relay at once, then moves to a direct path when one is found."
      description="Three phases between device A, a DERP relay, and device B. Start: traffic flows from A through DERP to B. Search: A pings B's known addresses, which opens A's NAT but may be dropped by B's NAT. A then sends CallMeMaybe through DERP, asking B to ping it. B pings A directly, and replies confirm the path works. Switch: traffic flows directly between A and B, checked every three seconds. If no reply arrives for six and a half seconds, DERP is used again."
      height={640}
    >
      <Band y={116} h={92} tone="relay" title="START: WORKS RIGHT AWAY" />
      <Band y={222} h={254} tone="control" title="SEARCH: FIND A DIRECT PATH" />
      <Band y={490} h={112} tone="data" title="SWITCH: GO DIRECT" />
      {[a, derp, b].map((x) => (
        <g key={x} stroke={colors.slate} strokeWidth="1.25" strokeDasharray="4 5">
          {[[96, 122], [150, 228], [256, 496], [524, 602]].map(([y1, y2]) => (
            <line key={y1} x1={x} y1={y1} x2={x} y2={y2} />
          ))}
        </g>
      ))}
      <Box x={a - 90} y={14} w={180} h={82} title="Device A" kind="Has traffic to send" tone="core" />
      <Box x={derp - 90} y={14} w={180} h={82} title="DERP relay" kind="Both sides can reach it" tone="relay" />
      <Box x={b - 90} y={14} w={180} h={82} title="Device B" kind="Behind a NAT" tone="core" />

      <Caption x={(a + derp) / 2} y={173} text="Your traffic" halo={bandTones.relay.fill} />
      <FlowLine id={id} d={`M${a} 186H${derp}`} flow="relayed" />
      <Caption x={(derp + b) / 2} y={173} text="Forwarded, still encrypted" halo={bandTones.relay.fill} />
      <FlowLine id={id} d={`M${derp} 186H${b}`} flow="relayed" />

      <Caption x={derp} y={277} text="1. A pings B's known addresses. This opens A's NAT." halo={bandTones.control.fill} />
      <FlowLine id={id} d={`M${a} 289H${b - 100}`} flow="control" />
      <Label x={b - 92} y={294} lines={["may be lost"]} anchor="start" />

      <Caption x={derp} y={329} text="2. A asks B, through DERP: “ping me here” (CallMeMaybe)" halo={bandTones.control.fill} />
      <FlowLine id={id} d={`M${a} 341H${derp}`} flow="control" />
      <FlowLine id={id} d={`M${derp} 341H${b}`} flow="control" />

      <Caption x={derp} y={381} text="3. B pings A directly. A's NAT is open, so it can arrive." halo={bandTones.control.fill} />
      <FlowLine id={id} d={`M${b} 393H${a}`} flow="control" />

      <Caption x={derp} y={433} text="4. Replies confirm that the direct path works." halo={bandTones.control.fill} />
      <FlowLine id={id} d={`M${a} 445H${b}`} flow="control" both />

      <Caption x={derp} y={544} text="Your traffic, without the relay" halo={bandTones.data.fill} bold />
      <FlowLine id={id} d={`M${a} 558H${b}`} flow="data" both />
      <Caption x={derp} y={586} text="Checked every 3 s. No reply for 6.5 s: DERP is used again." halo={bandTones.data.fill} />
      <Legend
        id={id}
        y={629}
        items={[
          { flow: "relayed", text: "Traffic, relayed", x: 100 },
          { flow: "control", text: "Path discovery", x: 310 },
          { flow: "data", text: "Traffic, direct", x: 510 },
        ]}
      />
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
