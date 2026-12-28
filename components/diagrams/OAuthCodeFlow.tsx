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
};

const lanes = [
  { x: 100, title: "User's browser", detail: "resource owner", fill: colors.blueLight, accent: colors.blue },
  { x: 312, title: "App", detail: "client", fill: colors.blueLight, accent: colors.blue },
  { x: 524, title: "Authorization server", detail: "issues tokens", fill: colors.amberLight, accent: colors.amber },
  { x: 736, title: "API", detail: "resource server", fill: colors.tealLight, accent: colors.teal },
];

const [browser, app, auth, api] = lanes.map((lane) => lane.x);

const messages = [
  { from: app, to: browser, label: "1. Redirect to sign in", detail: "code_challenge, state, scope", color: colors.blue },
  { from: browser, to: auth, label: "2. Sign in and approve scopes", detail: "the app never sees the password", color: colors.amber },
  { from: auth, to: app, label: "3. Authorization code", detail: "via browser redirect, with state", color: colors.amber },
  { from: app, to: auth, label: "4. Code + code_verifier", detail: "direct HTTPS request", color: colors.blue },
  { from: auth, to: app, label: "Tokens", detail: "access, optional refresh and ID", color: colors.amber },
  { from: app, to: api, label: "5. Request with access token", detail: "Authorization: Bearer", color: colors.blue },
  { from: api, to: app, label: "Data", detail: "if token and permissions are valid", color: colors.teal },
];

const FIRST_ROW = 130;
const ROW_HEIGHT = 58;

export function OAuthCodeFlow() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-700 dark:bg-neutral-800/70">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">
          Authorization Code with PKCE
        </p>
        <p className="mb-0 mt-1 text-sm text-slate-600 dark:text-neutral-300">
          The browser carries a short-lived code; the app exchanges it directly for tokens.
        </p>
      </div>
      <div className="overflow-x-auto bg-white px-3 py-6 sm:px-5">
        <svg
          aria-labelledby="oauth-code-title oauth-code-description"
          className="mx-auto block h-auto min-w-[640px] max-w-full"
          role="img"
          viewBox="0 0 836 540"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="oauth-code-title">OAuth 2.0 Authorization Code flow with PKCE</title>
          <desc id="oauth-code-description">
            The app redirects the browser to the authorization server with a code challenge. The user signs in and
            approves access. The app receives a code through a browser redirect, exchanges it with the code verifier
            for tokens, and calls the API with the access token.
          </desc>
          <defs>
            <marker id="oauth-arrow" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto">
              <path d="M0 0 9 4.5 0 9Z" fill={colors.muted} />
            </marker>
          </defs>

          {lanes.map((lane) => (
            <g key={lane.title}>
              <path d={`M${lane.x} 80V520`} stroke={colors.line} strokeWidth="1.5" strokeDasharray="4 5" />
              <rect
                x={lane.x - 90}
                y="20"
                width="180"
                height="60"
                rx="10"
                fill={lane.fill}
                stroke={lane.accent}
                strokeOpacity=".4"
              />
              <text x={lane.x} y="45" textAnchor="middle" fill={colors.ink} fontSize="14" fontWeight="700">
                {lane.title}
              </text>
              <text x={lane.x} y="64" textAnchor="middle" fill={colors.muted} fontSize="12">
                {lane.detail}
              </text>
            </g>
          ))}

          {messages.map((message, index) => {
            const y = FIRST_ROW + index * ROW_HEIGHT;
            const inset = message.to > message.from ? 4 : -4;
            const pathId = `oauth-step-${index}`;
            // Two-lane messages are labelled beside their source so text never sits on the middle lifeline.
            const spansLane = Math.abs(message.to - message.from) > 220;
            const labelX = spansLane ? message.from + Math.sign(message.to - message.from) * 106 : (message.from + message.to) / 2;
            return (
              <g key={message.label}>
                <path
                  id={pathId}
                  d={`M${message.from + inset} ${y}H${message.to - inset}`}
                  stroke={colors.muted}
                  strokeWidth="1.75"
                  markerEnd="url(#oauth-arrow)"
                  fill="none"
                />
                <text x={labelX} y={y - 9} textAnchor="middle" fill={message.color} fontSize="13" fontWeight="700">
                  {message.label}
                </text>
                <text x={labelX} y={y + 17} textAnchor="middle" fill={colors.muted} fontSize="12">
                  {message.detail}
                </text>
                <circle r="4" fill={message.color} className="motion-reduce:hidden">
                  <animateMotion dur="2.4s" begin={`-${index * 0.3}s`} repeatCount="indefinite">
                    <mpath href={`#${pathId}`} />
                  </animateMotion>
                </circle>
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="sr-only">
        The authorization code travels through the browser, but it can only be exchanged by the app that holds the
        matching code verifier.
      </figcaption>
    </figure>
  );
}
