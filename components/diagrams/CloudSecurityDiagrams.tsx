import { cs, CsNode, CsPanel, CsArrowDefs } from "./csShared";
import { CsFigure } from "./CsFigure";

const A = (c: string) => `url(#cs-${c.replace("#", "")})`;

export function IamEvaluationDiagram() {
  return (
    <CsFigure
      eyebrow="CLOUD IAM · AWS · GCP · AZURE"
      title="How a cloud evaluates an access request, then how each provider's evaluation logic differs"
      blurb="All three resolve a principal to policy to a decision; they disagree on how policies combine and who can issue a deny."
      titleId="iam-eval-title"
      descId="iam-eval-desc"
      descText="A principal is authenticated, its identity is federated if external, policies are evaluated, and a decision is returned. AWS combines identity and resource policies additively but lets any explicit deny win, bounded by SCPs and permission boundaries. GCP IAM bindings are additive across the resource hierarchy, and deny policies are evaluated before allow policies. Azure RBAC role assignments are additive and inherited down scope, narrowed by ABAC conditions, with rare deny assignments overriding allow."
      viewBox="0 0 900 490"
      caption="Cloud IAM evaluation funnel: authenticate, federate workload identity if external, evaluate policy, return a decision. AWS, GCP, and Azure differ in how policies combine and what can issue a deny."
    >
      <CsArrowDefs idPrefix="cs" colors={[cs.line, cs.blue]} />
      <CsNode x={20} y={40} width={140} height={56} lines={["Principal", "(user / workload)"]} fill="#fff" accent={cs.slate} fontSize={13} />
      <CsNode x={190} y={40} width={170} height={56} lines={["Federate identity", "(OIDC / WIF / AssumeRole)"]} fill={cs.blueLight} accent={cs.blue} fontSize={12} />
      <CsNode x={390} y={40} width={170} height={56} lines={["Evaluate policy", "against the request"]} fill={cs.blueLight} accent={cs.blue} fontSize={13} />
      <CsNode x={590} y={40} width={140} height={56} lines={["Decision"]} fill="#fff" accent={cs.slate} fontSize={13} />
      <path d={`M160 68H190`} stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      <path d={`M360 68H390`} stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      <path d={`M560 68H590`} stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />

      <CsPanel x={20} y={150} width={280} height={300} label="AWS" fill={cs.slateLight} stroke={cs.slate} />
      <CsNode x={36} y={182} width={248} height={58} lines={["Identity + resource policy", "combine additively (either can allow)"]} fill="#fff" accent={cs.slate} fontSize={12} />
      <CsNode x={36} y={254} width={248} height={50} lines={["An explicit Deny anywhere", "always wins"]} fill="#fff" accent={cs.rose} fontSize={12} />
      <CsNode x={36} y={318} width={248} height={58} lines={["SCPs, RCPs, and permission", "boundaries set a ceiling; never grant"]} fill="#fff" accent={cs.slate} fontSize={12} />

      <CsPanel x={310} y={150} width={280} height={300} label="GCP" fill={cs.tealLight} stroke={cs.teal} />
      <CsNode x={326} y={182} width={248} height={58} lines={["IAM bindings are additive across", "org → folder → project → resource"]} fill="#fff" accent={cs.teal} fontSize={12} />
      <CsNode x={326} y={254} width={248} height={50} lines={["Deny policies are evaluated before", "allow policies, as a whole"]} fill="#fff" accent={cs.rose} fontSize={12} />
      <CsNode x={326} y={318} width={248} height={58} lines={["Workload Identity Federation can", "grant roles to the principal directly"]} fill="#fff" accent={cs.teal} fontSize={12} />

      <CsPanel x={600} y={150} width={280} height={300} label="AZURE" fill={cs.violetLight} stroke={cs.violet} />
      <CsNode x={616} y={182} width={248} height={58} lines={["Role assignments are additive and", "inherited down the scope hierarchy"]} fill="#fff" accent={cs.violet} fontSize={12} />
      <CsNode x={616} y={254} width={248} height={50} lines={["ABAC conditions narrow a role;", "system-created Deny assignments override"]} fill="#fff" accent={cs.rose} fontSize={12} />
      <CsNode x={616} y={318} width={248} height={58} lines={["Managed identities remove the need", "for secrets inside Azure-hosted workloads"]} fill="#fff" accent={cs.violet} fontSize={12} />

      <path d="M660 96C660 120 160 120 160 150" stroke={cs.line} strokeWidth="1.5" strokeDasharray="4 4" fill="none" markerEnd={A(cs.line)} />
      <path d="M660 96C660 120 450 120 450 150" stroke={cs.line} strokeWidth="1.5" strokeDasharray="4 4" fill="none" markerEnd={A(cs.line)} />
      <path d="M660 96C660 120 740 120 740 150" stroke={cs.line} strokeWidth="1.5" strokeDasharray="4 4" fill="none" markerEnd={A(cs.line)} />
      <text x={20} y={478} fill={cs.muted} fontSize="13">All three let an identity provider federate external callers instead of handing out long-lived static keys.</text>
    </CsFigure>
  );
}

export function K8sRbacRequestPathDiagram() {
  return (
    <CsFigure
      eyebrow="KUBERNETES · RBAC"
      title="The Kubernetes API request path: authentication, authorization, admission, then persistence"
      blurb="RBAC is only the authorization stage; a request still passes through authentication first and admission control after."
      titleId="rbac-path-title"
      descId="rbac-path-desc"
      descText="A client request carries a certificate, bearer token, or OIDC identity. Authentication plugins establish a username and group set. Authorization, most commonly RBAC, checks whether that identity can perform the verb on the resource, unioning all matching RoleBindings and ClusterRoleBindings, default deny. Admission control, mutating then validating webhooks and policies, can still modify or reject the request. Only then is the object persisted to etcd and watched by controllers."
      viewBox="0 0 900 320"
      caption="Kubernetes API request path: authentication resolves identity, RBAC authorization unions matching role bindings with default deny, admission control mutates and validates, then the object is persisted to etcd."
    >
      <CsArrowDefs idPrefix="cs" colors={[cs.line]} />
      <CsNode x={20} y={100} width={130} height={64} lines={["Client", "(cert / token / OIDC)"]} fill="#fff" accent={cs.slate} fontSize={12} />
      <CsNode x={170} y={100} width={140} height={64} lines={["1. Authentication", "who are you?"]} fill={cs.blueLight} accent={cs.blue} fontSize={12} />
      <CsNode x={330} y={100} width={160} height={64} lines={["2. RBAC authorization", "union of role bindings, default deny"]} fill={cs.tealLight} accent={cs.teal} fontSize={12} />
      <CsNode x={510} y={100} width={170} height={64} lines={["3. Admission control", "mutating → validating webhooks"]} fill={cs.amberLight} accent={cs.amber} fontSize={12} />
      <CsNode x={700} y={100} width={150} height={64} lines={["4. Persist to etcd", "controllers reconcile"]} fill="#fff" accent={cs.slate} fontSize={12} />
      {[150, 310, 490, 680].map((x) => (
        <path key={x} d={`M${x} 132H${x + 20}`} stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      ))}
      <text x={20} y={250} fill={cs.rose} fontSize="14" fontWeight="700">Escalation paths to design against:</text>
      <text x={20} y={272} fill={cs.muted} fontSize="13">wildcard verbs/resources; bind, escalate, and impersonate rights; create-pod-as-privileged-SA;</text>
      <text x={20} y={292} fill={cs.muted} fontSize="13">reading Secrets; serviceaccounts/token; nodes/proxy; and CSR approval.</text>
    </CsFigure>
  );
}

export function JitAccessLifecycleDiagram() {
  return (
    <CsFigure
      eyebrow="JUST-IN-TIME ACCESS"
      title="The JIT access lifecycle, from request to automatic expiry, with a break-glass side path"
      blurb="Standing access is replaced by a short-lived grant that is requested, approved, used under audit, and revoked automatically."
      titleId="jit-title"
      descId="jit-desc"
      descText="A requester asks for a specific role or permission with a justification. An approver, or a policy engine for low-risk requests, grants a time-boxed elevation. The grant is active and audited while in use, then expires automatically and is revoked, generating an audit record. A parallel break-glass path allows emergency access without waiting for approval, but it is always logged and reviewed after the fact."
      viewBox="0 0 900 410"
      caption="JIT access lifecycle: request, approve, time-limited grant, active and audited use, automatic expiry and revocation; break-glass bypasses approval during an incident but is always logged and reviewed afterward."
    >
      <CsArrowDefs idPrefix="cs" colors={[cs.line, cs.rose]} />
      <CsNode x={20} y={60} width={110} height={58} lines={["1. Request", "role + justification"]} fill="#fff" accent={cs.slate} fontSize={11} />
      <CsNode x={160} y={60} width={120} height={58} lines={["2. Approve", "human or policy"]} fill={cs.blueLight} accent={cs.blue} fontSize={12} />
      <CsNode x={300} y={60} width={130} height={58} lines={["3. Time-limited grant", "scoped role, short TTL"]} fill={cs.tealLight} accent={cs.teal} fontSize={11} />
      <CsNode x={450} y={60} width={130} height={58} lines={["4. Active + audited", "session logged"]} fill={cs.tealLight} accent={cs.teal} fontSize={11} />
      <CsNode x={600} y={60} width={130} height={58} lines={["5. Session expires", "+ access revoked"]} fill="#fff" accent={cs.slate} fontSize={11} />
      <CsNode x={750} y={60} width={110} height={58} lines={["Audit record"]} fill="#fff" accent={cs.slate} fontSize={12} />
      {[130, 280, 430, 580, 730].map((x) => (
        <path key={x} d={`M${x} 89H${x + 20}`} stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      ))}

      <CsPanel x={20} y={190} width={860} height={170} label="BREAK-GLASS (EMERGENCY PATH)" fill={cs.roseLight} stroke={cs.rose} />
      <CsNode x={40} y={224} width={180} height={58} lines={["Incident declared;", "approval step bypassed"]} fill="#fff" accent={cs.rose} fontSize={12} />
      <CsNode x={253} y={224} width={180} height={58} lines={["Session forced to", "short TTL + heavy logging"]} fill="#fff" accent={cs.rose} fontSize={12} />
      <CsNode x={466} y={224} width={180} height={58} lines={["Real-time alert to", "security / on-call"]} fill="#fff" accent={cs.rose} fontSize={12} />
      <CsNode x={679} y={224} width={181} height={58} lines={["Mandatory post-incident", "review of what was used"]} fill="#fff" accent={cs.rose} fontSize={12} />
      {[220, 433, 646].map((x) => (
        <path key={x} d={`M${x} 253H${x + 33}`} stroke={cs.rose} strokeWidth="2" markerEnd={A(cs.rose)} fill="none" />
      ))}
      <path d="M220 118C220 150 130 160 130 190" stroke={cs.rose} strokeWidth="2" strokeDasharray="5 5" fill="none" markerEnd={A(cs.rose)} />
      <text x={20} y={400} fill={cs.muted} fontSize="13">An expired grant only blocks new sign-in; a session's own temporary credentials stay valid until they expire.</text>
    </CsFigure>
  );
}

export function SecretsEnvelopeDiagram() {
  return (
    <CsFigure
      eyebrow="SECRET MANAGEMENT"
      title="Envelope encryption and secret distribution from KMS to a running pod"
      blurb="A root key in a cloud KMS or Vault never leaves its boundary; it only wraps and unwraps the data key that encrypts the secret."
      titleId="secrets-title"
      descId="secrets-desc"
      descText="A KMS or Vault transit root key encrypts a per-secret data encryption key, which in turn encrypts the secret value; this is envelope encryption. The encrypted secret lives in a secret store such as Vault or a cloud secret manager. An External Secrets Operator running in the cluster pulls the secret, decrypts it through the KMS or Vault API using a workload identity, and materializes it as a native Kubernetes Secret that a pod mounts. A separate rotation loop periodically issues a new secret value and new data key without changing the root key."
      viewBox="0 0 900 310"
      caption="Envelope encryption flow: KMS root key wraps a data key, which encrypts the secret in a secret store; External Secrets Operator syncs it into a Kubernetes Secret mounted by a pod; a rotation loop refreshes the secret value on a schedule."
    >
      <CsArrowDefs idPrefix="cs" colors={[cs.line]} />
      <CsNode x={20} y={90} width={120} height={66} lines={["KMS / Vault", "root key (never leaves)"]} fill={cs.violetLight} accent={cs.violet} fontSize={12} />
      <CsNode x={160} y={90} width={120} height={66} lines={["Data encryption key", "wrapped by root key"]} fill={cs.violetLight} accent={cs.violet} fontSize={12} />
      <CsNode x={300} y={90} width={130} height={66} lines={["Secret store", "(Vault / Secrets Manager)"]} fill={cs.blueLight} accent={cs.blue} fontSize={12} />
      <CsNode x={450} y={90} width={150} height={66} lines={["External Secrets Operator", "pulls via its own identity"]} fill={cs.tealLight} accent={cs.teal} fontSize={11} />
      <CsNode x={620} y={90} width={120} height={66} lines={["Kubernetes", "Secret object"]} fill="#fff" accent={cs.slate} fontSize={12} />
      <CsNode x={760} y={90} width={90} height={66} lines={["Pod"]} fill="#fff" accent={cs.slate} fontSize={13} />
      {[140, 280, 430, 600, 740].map((x) => (
        <path key={x} d={`M${x} 123H${x + 20}`} stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      ))}
      <path d="M365 156C365 190 365 190 365 212" stroke={cs.amber} strokeWidth="2" strokeDasharray="5 5" fill="none" markerEnd={A(cs.line)} />
      <text x={365} y={232} textAnchor="middle" fill={cs.amber} fontSize="12" fontWeight="700">rotation loop: new value + new DEK on a schedule</text>
      <text x={20} y={280} fill={cs.muted} fontSize="13">A Kubernetes Secret is base64, not encrypted at rest without a KMS-backed etcd encryption provider.</text>
    </CsFigure>
  );
}

export function WorkloadSecurityLayersDiagram() {
  return (
    <CsFigure
      eyebrow="WORKLOAD, CLUSTER, AND NODE SECURITY"
      title="Defense in depth from image build to running container, with observability feeding every layer"
      blurb="Each layer narrows what a compromised workload can do next; no single control is sufficient on its own."
      titleId="wl-sec-title"
      descId="wl-sec-desc"
      descText="A container image is built, scanned, and signed in the supply chain. Admission control enforces Pod Security Standards and policy-as-device rules before a pod is scheduled. Network policy restricts which pods can talk to which. The node itself is hardened and isolated by workload. Runtime detection watches running containers for anomalous syscalls or process activity. All five layers emit signals into observability, which feeds back into policy tuning."
      viewBox="0 0 900 300"
      caption="Defense-in-depth layers for workload and node security: image supply chain, admission control and Pod Security Standards, network policy, node hardening, and runtime detection, all feeding observability."
    >
      <CsArrowDefs idPrefix="cs" colors={[cs.line]} />
      {[
        { x: 20, label: ["Image supply chain", "build, scan, sign"], c: cs.slate, f: "#fff" },
        { x: 190, label: ["Admission control", "Pod Security Standards"], c: cs.blue, f: cs.blueLight },
        { x: 360, label: ["Network policy", "default-deny east-west"], c: cs.teal, f: cs.tealLight },
        { x: 530, label: ["Node hardening", "CIS bench, isolation pools"], c: cs.amber, f: cs.amberLight },
        { x: 700, label: ["Runtime detection", "syscall / process anomaly"], c: cs.rose, f: cs.roseLight },
      ].map((b) => (
        <CsNode key={b.x} x={b.x} y={60} width={150} height={72} lines={b.label} fill={b.f} accent={b.c} fontSize={12} />
      ))}
      {[170, 340, 510, 680].map((x) => (
        <path key={x} d={`M${x} 96H${x + 20}`} stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      ))}
      <CsNode x={350} y={190} width={200} height={50} lines={["Observability", "logs, metrics, alerts"]} fill="#fff" accent={cs.slate} fontSize={12} />
      {[95, 265, 435, 605, 775].map((x) => (
        <path key={x} d={`M${x} 132V165L450 190`} stroke={cs.line} strokeWidth="1.5" strokeDasharray="4 4" fill="none" markerEnd={A(cs.line)} />
      ))}
      <text x={20} y={272} fill={cs.muted} fontSize="13">Network policy only isolates traffic if the CNI enforces it (Calico, Cilium, Kube-router, VPC CNI); Flannel does not.</text>
    </CsFigure>
  );
}

export function IacComparisonDiagram() {
  return (
    <CsFigure
      eyebrow="INFRASTRUCTURE AS CODE"
      title="Two different control loops: Terraform's plan-and-apply versus Crossplane's continuous reconciliation"
      blurb="Terraform changes infrastructure when a human or CI pipeline runs it; Crossplane keeps changing it forever, in-cluster."
      titleId="iac-title"
      descId="iac-desc"
      descText="Terraform reads HCL configuration, computes a plan by diffing against a state file, and applies that plan to cloud APIs when a run is triggered, typically from CI on merge. Crossplane runs as Kubernetes controllers that continuously watch custom resources describing desired infrastructure and reconcile actual cloud state toward them, the same control loop pattern as any other Kubernetes operator, with no separate state file. Many platform teams run both: Terraform for the account and network foundation that changes rarely, Crossplane for infrastructure that application teams self-service through Kubernetes APIs."
      viewBox="0 0 900 340"
      caption="Terraform: HCL config diffed against a state file, planned and applied on a triggered run. Crossplane: Kubernetes controllers continuously reconcile custom resources against live cloud state with no separate state file. Many teams combine both."
    >
      <CsArrowDefs idPrefix="cs" colors={[cs.line, cs.teal]} />
      <CsPanel x={20} y={30} width={410} height={260} label="TERRAFORM — TRIGGERED PLAN/APPLY" fill={cs.blueLight} stroke={cs.blue} />
      <CsNode x={36} y={72} width={110} height={54} lines={["HCL config", "in git"]} fill="#fff" accent={cs.blue} fontSize={13} />
      <CsNode x={166} y={72} width={110} height={54} lines={["Plan vs", "state file"]} fill="#fff" accent={cs.blue} fontSize={13} />
      <CsNode x={296} y={72} width={118} height={54} lines={["Apply on", "CI trigger"]} fill="#fff" accent={cs.blue} fontSize={13} />
      <path d="M146 99H166" stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      <path d="M276 99H296" stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      <text x={36} y={168} fill={cs.muted} fontSize="13">One-shot run. Drift is silent until the next plan.</text>
      <text x={36} y={190} fill={cs.muted} fontSize="13">Good fit: accounts, networking, IAM foundation.</text>

      <CsPanel x={470} y={30} width={410} height={260} label="CROSSPLANE — CONTINUOUS RECONCILIATION" fill={cs.tealLight} stroke={cs.teal} />
      <CsNode x={486} y={72} width={160} height={54} lines={["Custom resource", "(desired state)"]} fill="#fff" accent={cs.teal} fontSize={13} />
      <CsNode x={686} y={72} width={180} height={54} lines={["Controller diffs", "against live cloud"]} fill="#fff" accent={cs.teal} fontSize={13} />
      <path d="M646 99H686" stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      <path d="M776 126C776 158 566 158 566 126" stroke={cs.teal} strokeWidth="2" strokeDasharray="4 4" fill="none" markerEnd={A(cs.teal)} />
      <text x={486} y={168} fill={cs.muted} fontSize="13">Always-on loop; drift self-heals within one poll interval.</text>
      <text x={486} y={190} fill={cs.muted} fontSize="13">Good fit: self-service, app-team-owned infra via K8s API.</text>

      <text x={20} y={320} fill={cs.ink} fontSize="14" fontWeight="700">Mixed usage is common: Terraform owns the foundation; Crossplane exposes a narrow, policy-guarded slice to teams.</text>
    </CsFigure>
  );
}

export function ManagedK8sSharedResponsibilityDiagram() {
  return (
    <CsFigure
      eyebrow="MANAGED KUBERNETES · EKS · GKE · AKS"
      title="Shared responsibility: what the cloud manages versus what the customer still owns"
      blurb="All three manage the control plane's availability and patching; identity integration and node-level hardening still differ."
      titleId="mk8s-title"
      descId="mk8s-desc"
      descText="In EKS, GKE, and AKS alike, the provider operates the control plane, including etcd and API server availability and patching. The customer always owns workload configuration, RBAC bindings, network policy, and node operating-system patching unless using a fully managed node type. Identity integration differs: EKS maps IAM principals to Kubernetes RBAC through aws-auth or EKS access entries, GKE maps Google Identity and Workload Identity Federation to Kubernetes service accounts, and AKS maps Microsoft Entra ID principals to Kubernetes RBAC through Azure RBAC for Kubernetes authorization."
      viewBox="0 0 900 360"
      caption="Shared responsibility split across EKS, GKE, and AKS: the provider manages control-plane availability and patching; the customer manages workloads, RBAC, network policy, and node patching, with each cloud using a different identity-to-RBAC mapping."
    >
      <CsPanel x={20} y={30} width={860} height={100} label="CLOUD PROVIDER MANAGES" fill={cs.tealLight} stroke={cs.teal} />
      <CsNode x={36} y={62} width={195} height={56} lines={["Control plane availability,", "upgrades, and patching"]} fill="#fff" accent={cs.teal} fontSize={12} />
      <CsNode x={246} y={62} width={195} height={56} lines={["etcd durability", "and encryption at rest"]} fill="#fff" accent={cs.teal} fontSize={12} />
      <CsNode x={456} y={62} width={195} height={56} lines={["API server certificates", "and endpoint exposure"]} fill="#fff" accent={cs.teal} fontSize={12} />
      <CsNode x={666} y={62} width={195} height={56} lines={["Control-plane audit", "log availability"]} fill="#fff" accent={cs.teal} fontSize={12} />

      <CsPanel x={20} y={150} width={860} height={100} label="CUSTOMER STILL OWNS" fill={cs.amberLight} stroke={cs.amber} />
      <CsNode x={36} y={182} width={195} height={56} lines={["RBAC bindings,", "Pod Security, NetworkPolicy"]} fill="#fff" accent={cs.amber} fontSize={12} />
      <CsNode x={246} y={182} width={195} height={56} lines={["Node OS patching", "(unless fully managed nodes)"]} fill="#fff" accent={cs.amber} fontSize={12} />
      <CsNode x={456} y={182} width={195} height={56} lines={["Workload config,", "secrets, image supply chain"]} fill="#fff" accent={cs.amber} fontSize={12} />
      <CsNode x={666} y={182} width={195} height={56} lines={["Identity-to-RBAC", "mapping (see below)"]} fill="#fff" accent={cs.amber} fontSize={12} />

      <text x={20} y={282} fill={cs.ink} fontSize="13"><tspan fontWeight="700">EKS:</tspan> aws-auth or access entries map IAM → RBAC; EKS Pod Identity is the newer, simpler alternative to IRSA.</text>
      <text x={20} y={304} fill={cs.ink} fontSize="13"><tspan fontWeight="700">GKE:</tspan> Workload Identity Federation maps Google identity → a Kubernetes SA, by impersonation or direct access.</text>
      <text x={20} y={326} fill={cs.ink} fontSize="13"><tspan fontWeight="700">AKS:</tspan> Microsoft Entra ID (formerly Azure AD) → Azure RBAC for Kubernetes authorization.</text>
    </CsFigure>
  );
}

export function CspmPipelineDiagram() {
  return (
    <CsFigure
      eyebrow="CSPM · PROWLER"
      title="The CSPM loop: scan every account, score every finding, close the highest-risk ones first, re-scan for drift"
      blurb="A scanner alone is not a program; triage, ownership, and a feedback loop into prevention are what make it one."
      titleId="cspm-title"
      descId="cspm-desc"
      descText="A CSPM tool such as Prowler calls each cloud's read-only APIs and evaluates configuration against benchmarks like CIS and provider-specific checks. Raw findings are deduplicated and triaged: severity, exploitability, and blast radius combine into a priority, not severity alone. High-priority findings are either auto-remediated through a guarded pipeline or routed to the owning team as a ticket with a deadline. Everything is re-scanned on a schedule to catch drift and verify the fix actually held, and the resulting metrics feed back into admission-time prevention so the same class of finding stops recurring."
      viewBox="0 0 900 300"
      caption="CSPM loop: cloud API scan, finding triage by risk not just severity, auto-remediation or ticket with a deadline, scheduled re-scan to catch drift, and metrics feeding back into admission-time prevention."
    >
      <CsArrowDefs idPrefix="cs" colors={[cs.line, cs.amber]} />
      <CsNode x={20} y={90} width={140} height={66} lines={["Scan cloud APIs", "(CIS + provider checks)"]} fill="#fff" accent={cs.slate} fontSize={12} />
      <CsNode x={195} y={90} width={150} height={66} lines={["Triage by risk,", "not severity alone"]} fill={cs.blueLight} accent={cs.blue} fontSize={12} />
      <CsNode x={380} y={56} width={140} height={56} lines={["Auto-remediate", "(guarded, reversible)"]} fill={cs.tealLight} accent={cs.teal} fontSize={12} />
      <CsNode x={380} y={128} width={140} height={56} lines={["Ticket to owner", "with a deadline"]} fill={cs.amberLight} accent={cs.amber} fontSize={12} />
      <CsNode x={555} y={90} width={140} height={66} lines={["Re-scan on schedule", "catch drift, verify fix"]} fill="#fff" accent={cs.slate} fontSize={11} />
      <CsNode x={730} y={90} width={150} height={66} lines={["Metrics feed", "prevention policy"]} fill="#fff" accent={cs.slate} fontSize={12} />
      <path d="M160 123H195" stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      <path d="M345 106C360 95 370 88 380 84" stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      <path d="M345 140C360 150 370 156 380 156" stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      <path d="M520 84C540 84 548 95 555 106" stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      <path d="M520 156C540 156 548 145 555 136" stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      <path d="M695 123H730" stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      <path d="M805 156C805 220 90 220 90 156" stroke={cs.amber} strokeWidth="1.5" strokeDasharray="5 5" fill="none" markerEnd={A(cs.amber)} />
      <text x={20} y={280} fill={cs.muted} fontSize="13">Measure the program by mean time to remediate and recurrence rate, not by open-finding count alone.</text>
    </CsFigure>
  );
}

export function ThreatModelTabletopDiagram() {
  return (
    <CsFigure
      eyebrow="SECURE ARCHITECTURE REVIEW"
      title="A tabletop exercise, from scoping to tracked follow-up"
      blurb="A tabletop rehearses a specific scenario against the real design and ends in owned actions, not a slide deck."
      titleId="tabletop-title"
      descId="tabletop-desc"
      descText="A tabletop exercise starts by scoping a realistic scenario and inviting the people who would actually respond. A facilitator delivers the scenario as a series of injects, additional facts revealed over time, and the group discusses what they would detect, decide, and do at each step using the real architecture, not an idealized one. Gaps surface as findings, each one assigned an owner and a due date, and the exercise closes with a short report. A follow-up review later confirms the actions actually landed."
      viewBox="0 0 900 230"
      caption="Tabletop exercise flow: scope a realistic scenario, deliver it as timed injects, discuss detection and response against the real architecture, record findings with an owner and due date, and verify follow-up later."
    >
      <CsArrowDefs idPrefix="cs" colors={[cs.line]} />
      <CsNode x={20} y={70} width={150} height={68} lines={["Scope the scenario", "+ invite responders"]} fill="#fff" accent={cs.slate} fontSize={12} />
      <CsNode x={190} y={70} width={150} height={68} lines={["Deliver injects", "over time"]} fill={cs.blueLight} accent={cs.blue} fontSize={12} />
      <CsNode x={360} y={70} width={150} height={68} lines={["Discuss detection", "+ response vs. real design"]} fill={cs.tealLight} accent={cs.teal} fontSize={11} />
      <CsNode x={530} y={70} width={150} height={68} lines={["Record findings", "owner + due date"]} fill={cs.amberLight} accent={cs.amber} fontSize={12} />
      <CsNode x={700} y={70} width={150} height={68} lines={["Verify follow-up", "at next review"]} fill="#fff" accent={cs.slate} fontSize={12} />
      {[170, 340, 510, 680].map((x) => (
        <path key={x} d={`M${x} 104H${x + 20}`} stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      ))}
    </CsFigure>
  );
}

export function GrafanaStackSecurityDiagram() {
  return (
    <CsFigure
      eyebrow="OBSERVABILITY · GRAFANA STACK"
      title="Metrics, logs, and traces at system level, and where security signal rides along"
      blurb="The three signal types feed one dashboard and alerting layer; security signal is a consumer of the same pipeline, not a separate stack."
      titleId="grafana-title"
      descId="grafana-desc"
      descText="Instrumentation, typically Prometheus client libraries or OpenTelemetry, emits metrics, logs, and traces from workloads. Metrics flow into a time-series store such as Mimir or Prometheus; logs into a log store such as Loki; traces into a store such as Tempo. Grafana queries all three for dashboards, and an alerting layer evaluates rules across them, routing to on-call. Security-relevant signal, such as authorization denials, admission rejections, and anomalous process activity, rides the same pipeline and is correlated in Grafana rather than living in a separate, disconnected security tool."
      viewBox="0 0 900 320"
      caption="Observability pipeline: instrumentation emits metrics, logs, and traces; dedicated stores hold each signal type; Grafana queries all three for dashboards and alerting; security-relevant signals ride the same pipeline and are correlated alongside operational signals."
    >
      <CsArrowDefs idPrefix="cs" colors={[cs.line, cs.rose]} />
      <CsNode x={20} y={40} width={170} height={58} lines={["Instrumentation", "client libs / OpenTelemetry"]} fill="#fff" accent={cs.slate} fontSize={11} />
      <CsNode x={20} y={150} width={130} height={58} lines={["Metrics →", "Mimir / Prometheus"]} fill={cs.blueLight} accent={cs.blue} fontSize={12} />
      <CsNode x={170} y={150} width={130} height={58} lines={["Logs →", "Loki"]} fill={cs.tealLight} accent={cs.teal} fontSize={12} />
      <CsNode x={320} y={150} width={130} height={58} lines={["Traces →", "Tempo"]} fill={cs.violetLight} accent={cs.violet} fontSize={12} />
      <CsNode x={500} y={100} width={180} height={100} lines={["Grafana", "dashboards + alerting", "correlates all three"]} fill="#fff" accent={cs.slate} fontSize={12} />
      <CsNode x={720} y={70} width={160} height={56} lines={["On-call routing", "(paging, incident)"]} fill={cs.amberLight} accent={cs.amber} fontSize={12} />
      <CsNode x={720} y={150} width={160} height={58} lines={["Security signal", "(authz denies, admission rejects)"]} fill={cs.roseLight} accent={cs.rose} fontSize={11} />
      <path d="M105 98C105 120 85 135 85 150" stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      <path d="M105 98C150 110 200 130 235 150" stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      <path d="M105 98C200 110 320 130 385 150" stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      <path d="M150 179C300 179 400 140 500 130" stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      <path d="M300 179C380 179 440 160 500 150" stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      <path d="M450 179C470 179 485 175 500 170" stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      <path d="M680 130C700 120 710 110 720 98" stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      <path d="M680 170C700 175 710 177 720 178" stroke={cs.rose} strokeWidth="2" markerEnd={A(cs.rose)} fill="none" />
      <text x={20} y={300} fill={cs.muted} fontSize="13">Security-relevant signal rides the same pipeline as operational signal, not a separate stack.</text>
    </CsFigure>
  );
}

export function PlatformToolingOperatingLoopDiagram() {
  return (
    <CsFigure
      eyebrow="GO · PYTHON · SHELL FOR PLATFORM TOOLING"
      title="Operating your own tool: a controller's reconcile loop and the signals that keep it owned"
      blurb="Writing the tool is a small part of the job; operating it in production for years is the rest."
      titleId="tooling-title"
      descId="tooling-desc"
      descText="A Go controller watches Kubernetes objects or an external API, computes the difference between desired and actual state, and takes an idempotent action, then requeues on a backoff schedule. Every reconcile emits metrics for queue depth, error rate, and reconcile latency, and structured logs for each decision. Alerts fire on stuck queues or rising error rates and page the owning team, closing the loop back to a code or config change. Python and Shell typically fill the exporter, one-off automation, and operational tooling around that controller, with the same expectations for logging, metrics, and ownership."
      viewBox="0 0 900 280"
      caption="Operating loop for platform tooling: a Go controller watches state, diffs desired versus actual, takes an idempotent action, requeues on backoff, and emits metrics and logs that drive alerts back to the owning team."
    >
      <CsArrowDefs idPrefix="cs" colors={[cs.line]} />
      <CsNode x={20} y={40} width={140} height={58} lines={["Watch", "objects / API"]} fill="#fff" accent={cs.slate} fontSize={12} />
      <CsNode x={180} y={40} width={140} height={58} lines={["Diff desired", "vs actual"]} fill={cs.blueLight} accent={cs.blue} fontSize={12} />
      <CsNode x={340} y={40} width={140} height={58} lines={["Idempotent", "action"]} fill={cs.tealLight} accent={cs.teal} fontSize={12} />
      <CsNode x={500} y={40} width={140} height={58} lines={["Requeue", "w/ backoff"]} fill="#fff" accent={cs.slate} fontSize={12} />
      {[160, 320, 480].map((x) => (
        <path key={x} d={`M${x} 69H${x + 20}`} stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      ))}
      <path d="M560 98C600 98 650 120 650 150C650 172 260 172 260 98" stroke={cs.line} strokeWidth="2" strokeDasharray="4 4" fill="none" markerEnd={A(cs.line)} />
      <CsNode x={180} y={195} width={200} height={58} lines={["Metrics + structured logs", "queue depth, errors, latency"]} fill={cs.amberLight} accent={cs.amber} fontSize={11} />
      <CsNode x={460} y={195} width={180} height={58} lines={["Alert on stuck queue", "or rising error rate"]} fill={cs.roseLight} accent={cs.rose} fontSize={12} />
      <CsNode x={680} y={195} width={200} height={58} lines={["Owning team pages,", "fixes code or config"]} fill="#fff" accent={cs.slate} fontSize={12} />
      <path d="M380 224H460" stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      <path d="M640 224H680" stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
    </CsFigure>
  );
}

export function PlatformSecurityReferenceArchitectureDiagram() {
  return (
    <CsFigure
      eyebrow="ILLUSTRATIVE REFERENCE ARCHITECTURE"
      title="How these pieces fit together across a multi-cloud Kubernetes platform"
      blurb="One illustrative way to combine identity, secrets, workload security, IaC, and observability. Not a description of any specific company's production system."
      titleId="ref-arch-title"
      descId="ref-arch-desc"
      descText="Cloud IAM and Kubernetes RBAC sit in an identity layer, fed by just-in-time access for elevation. Infrastructure as code, a mix of Terraform for the foundation and Crossplane for self-service, provisions managed Kubernetes clusters on EKS, GKE, or AKS. Those clusters run workloads protected by Pod Security Standards, network policy, and runtime detection, pulling secrets through an External Secrets Operator backed by a KMS or Vault, inside the cluster trust boundary. CSPM is a separate, read-only scanner that continuously reads the identity, IaC, and workload layers for drift from policy; it is drawn to one side because it observes every layer rather than sitting inside the request path. The stack also feeds a single telemetry arrow into an observability layer, which both operations and security consume."
      viewBox="0 0 1000 720"
      minWidth={620}
      caption="Illustrative reference architecture: an identity layer (cloud IAM, Kubernetes RBAC, JIT access) governs an infrastructure-as-code layer (Terraform plus Crossplane) that provisions managed Kubernetes clusters across EKS, GKE, and AKS; those clusters run workloads secured by Pod Security Standards, network policy, and runtime detection inside the cluster trust boundary, pulling secrets from a KMS/Vault-backed External Secrets Operator; a separate CSPM scanner reads every layer for drift; and the stack feeds a single telemetry connector into an observability layer consumed by both operations and security. This is an illustrative design, not a description of any specific company's production system."
    >
      <CsArrowDefs idPrefix="cs" colors={[cs.line, cs.violet, cs.amber]} />

      {/* Identity layer: 3 boxes, bottom edge at y=120 */}
      <CsPanel x={20} y={20} width={660} height={120} label="IDENTITY LAYER" fill={cs.violetLight} stroke={cs.violet} />
      <CsNode x={36} y={58} width={210} height={62} lines={["Cloud IAM", "(AWS, GCP, Azure)"]} fill="#fff" accent={cs.violet} fontSize={18} />
      <CsNode x={266} y={58} width={160} height={62} lines={["Kubernetes", "RBAC"]} fill="#fff" accent={cs.violet} fontSize={18} />
      <CsNode x={446} y={58} width={180} height={62} lines={["Just-in-time", "access"]} fill="#fff" accent={cs.violet} fontSize={18} />

      {/* IaC layer: top edge at y=160; boxes + provisions label bottom at y=330 */}
      <CsPanel x={20} y={160} width={660} height={190} label="INFRASTRUCTURE AS CODE" fill={cs.blueLight} stroke={cs.blue} />
      <CsNode x={36} y={198} width={260} height={62} lines={["Terraform", "accounts & network"]} fill="#fff" accent={cs.blue} fontSize={17} />
      <CsNode x={316} y={198} width={300} height={62} lines={["Crossplane", "self-service via K8s API"]} fill="#fff" accent={cs.blue} fontSize={17} />
      <CsNode x={110} y={280} width={480} height={50} lines={["Provisions managed K8s: EKS / GKE / AKS"]} fill="#fff" accent={cs.blue} fontSize={16} />

      {/* Workload layer: top edge at y=370, bottom at y=566 */}
      <CsPanel x={20} y={370} width={660} height={196} label="WORKLOAD LAYER — INSIDE CLUSTER TRUST BOUNDARY" fill={cs.tealLight} stroke={cs.teal} />
      <CsNode x={36} y={408} width={180} height={64} lines={["Pod Security", "+ policy engine"]} fill="#fff" accent={cs.teal} fontSize={17} />
      <CsNode x={230} y={408} width={200} height={64} lines={["Network policy", "default-deny"]} fill="#fff" accent={cs.teal} fontSize={17} />
      <CsNode x={444} y={408} width={210} height={64} lines={["Runtime detection"]} fill="#fff" accent={cs.teal} fontSize={17} />
      <CsNode x={36} y={482} width={310} height={64} lines={["External Secrets Operator", "syncs into a K8s Secret"]} fill="#fff" accent={cs.teal} fontSize={16} />
      <CsNode x={366} y={482} width={260} height={64} lines={["KMS / Vault", "(outside the cluster)"]} fill="#fff" accent={cs.violet} fontSize={17} />
      <path d="M346 514H366" stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />

      {/* Observability layer: top edge at y=586, bottom at y=690 */}
      <CsPanel x={20} y={586} width={660} height={104} label="OBSERVABILITY — TELEMETRY FOR OPS AND SECURITY" fill={cs.amberLight} stroke={cs.amber} />
      <CsNode x={36} y={620} width={260} height={50} lines={["Metrics, logs, traces"]} fill="#fff" accent={cs.amber} fontSize={17} />
      <CsNode x={316} y={620} width={340} height={50} lines={["Dashboards, alerting,", "security-signal correlation"]} fill="#fff" accent={cs.amber} fontSize={16} />

      {/* identity -> iac (box edge to panel edge) */}
      <path d="M141 120V160" stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      <path d="M346 120V160" stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      <path d="M536 120V160" stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      {/* iac row -> provisions label -> workload (box edge to panel edge) */}
      <path d="M166 260V280" stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      <path d="M466 260V280" stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      <path d="M350 330V370" stroke={cs.line} strokeWidth="2" markerEnd={A(cs.line)} fill="none" />
      {/* workload -> observability: a single telemetry arrow, in-flow, no side margin lines */}
      <path d="M350 566V586" stroke={cs.amber} strokeWidth="2.5" strokeDasharray="5 4" markerEnd={A(cs.amber)} fill="none" />

      {/* CSPM: separate side panel, reads every layer, never crosses another box */}
      <CsPanel x={710} y={20} width={270} height={680} label="CSPM" fill={cs.roseLight} stroke={cs.rose} />
      <CsNode x={730} y={60} width={230} height={70} lines={["Read-only scan of", "cloud + cluster config"]} fill="#fff" accent={cs.rose} fontSize={18} />
      <path d="M845 130V200" stroke={cs.rose} strokeWidth="1.5" strokeDasharray="3 4" fill="none" />
      <text x={730} y={180} fill={cs.rose} fontSize="16" fontWeight="700">Continuously reads:</text>
      <path d="M730 200H950" stroke={cs.rose} strokeWidth="1.5" strokeDasharray="3 4" fill="none" />
      <path d="M730 200V560" stroke={cs.rose} strokeWidth="1.5" strokeDasharray="3 4" fill="none" />
      <text x={746} y={224} fill={cs.ink} fontSize="16">• Identity policy</text>
      <text x={746} y={248} fill={cs.ink} fontSize="16">• IaC state</text>
      <text x={746} y={272} fill={cs.ink} fontSize="16">• Workload config</text>
      <path d="M730 560V590" stroke={cs.rose} strokeWidth="1.5" strokeDasharray="3 4" fill="none" />
      <CsNode x={730} y={590} width={230} height={90} lines={["Findings → triage →", "fix or admission", "guardrail"]} fill="#fff" accent={cs.rose} fontSize={16} />
    </CsFigure>
  );
}

function SeqActor({ x, label }: { x: number; label: string[] }) {
  return (
    <g>
      <CsNode x={x - 70} y={20} width={140} height={44} lines={label} fill="#fff" accent={cs.slate} fontSize={12} />
      <path d={`M${x} 64V400`} stroke={cs.line} strokeWidth="1.5" strokeDasharray="3 4" fill="none" />
    </g>
  );
}

function SeqMsg({
  x1,
  x2,
  y,
  label,
  dashed,
  color,
}: {
  x1: number;
  x2: number;
  y: number;
  label: string;
  dashed?: boolean;
  color: string;
}) {
  return (
    <g>
      <text x={(x1 + x2) / 2} y={y - 8} textAnchor="middle" fill={cs.ink} fontSize="12" fontWeight="600">
        {label}
      </text>
      <path
        d={`M${x1} ${y}H${x2}`}
        stroke={color}
        strokeWidth="2"
        strokeDasharray={dashed ? "5 4" : undefined}
        fill="none"
        markerEnd={A(color)}
      />
    </g>
  );
}

export function WorkloadIdentityTokenExchangeDiagram() {
  return (
    <CsFigure
      eyebrow="SEQUENCE · CLOUD IAM"
      title="Workload identity token exchange: from a projected service account token to scoped cloud credentials"
      blurb="No static cloud key is stored in the cluster; the pod exchanges a short-lived, audience-scoped token for short-lived cloud credentials."
      titleId="iam-seq-title"
      descId="iam-seq-desc"
      descText="A pod requests a projected service account token from the kubelet, which is signed by the cluster's OIDC issuer and scoped to a specific audience. The workload presents that token to the cloud's token exchange endpoint, such as AWS STS AssumeRoleWithWebIdentity or GCP Workload Identity Federation's token exchange. The cloud side validates the token's signature against the cluster's published JWKS and checks that the subject and audience claims match a configured trust policy before issuing short-lived cloud credentials, which the workload then uses to call the cloud API directly."
      viewBox="0 0 900 450"
      caption="Sequence: a pod requests a projected, audience-scoped service account token from the kubelet; it presents that token to the cloud's token exchange endpoint; the cloud validates the token's signature and claims against a trust policy and returns short-lived credentials; the pod calls the cloud API with those credentials."
    >
      <CsArrowDefs idPrefix="cs" colors={[cs.line, cs.blue, cs.teal]} />
      <SeqActor x={110} label={["Pod / workload"]} />
      <SeqActor x={340} label={["Kubernetes API", "(OIDC issuer)"]} />
      <SeqActor x={570} label={["Cloud STS / WIF", "token exchange"]} />
      <SeqActor x={800} label={["Cloud API"]} />

      <SeqMsg x1={110} x2={340} y={100} label="1. Request projected SA token" color={cs.line} />
      <SeqMsg x1={340} x2={110} y={150} label="2. Short-lived OIDC JWT, audience-scoped" dashed color={cs.line} />
      <SeqMsg x1={110} x2={570} y={200} label="3. Present JWT (AssumeRoleWithWebIdentity / WIF exchange)" color={cs.blue} />
      <text x={570} y={230} textAnchor="middle" fill={cs.muted} fontSize="12">validates signature vs JWKS; matches sub + aud to trust policy</text>
      <SeqMsg x1={570} x2={110} y={280} label="4. Short-lived cloud credentials" dashed color={cs.blue} />
      <SeqMsg x1={110} x2={800} y={330} label="5. Call cloud API with credentials" color={cs.teal} />
      <SeqMsg x1={800} x2={110} y={380} label="6. Response, scoped to the assumed role" dashed color={cs.teal} />
      <text x={20} y={430} fill={cs.muted} fontSize="13">Pin the trust policy's subject claim to one namespace and service account, never a wildcard.</text>
    </CsFigure>
  );
}

export function JitGrantExpiryDiagram() {
  return (
    <CsFigure
      eyebrow="SEQUENCE · JUST-IN-TIME ACCESS"
      title="A JIT grant from request to expiry, and what happens to credentials already issued"
      blurb="Expiring the grant stops new sign-in; it does not revoke a session's temporary credentials, which run until their own expiry."
      titleId="jit-seq-title"
      descId="jit-seq-desc"
      descText="A requester asks the access system for a role with a justification. An approver or policy engine grants it for a bounded duration. The requester then signs in through the identity provider, which issues a session with its own temporary credentials, for example AWS STS credentials from an Identity Center permission set. When the grant's duration elapses, the access system removes the assignment, so a new sign-in attempt is denied. The already-issued session credentials are not revoked by that expiry; they continue to work until their own, separately configured, expiry time."
      viewBox="0 0 900 450"
      caption="Sequence: a requester asks for a role; an approver grants it for a bounded duration; the requester signs in and receives session credentials with their own expiry; when the grant duration elapses the assignment is removed, blocking new sign-in, but already-issued session credentials keep working until their own expiry."
    >
      <CsArrowDefs idPrefix="cs" colors={[cs.line, cs.blue, cs.rose]} />
      <SeqActor x={90} label={["Requester"]} />
      <SeqActor x={320} label={["Access system", "(approval + grant)"]} />
      <SeqActor x={560} label={["Identity provider", "(sign-in)"]} />
      <SeqActor x={800} label={["Session credentials", "(e.g. STS)"]} />

      <SeqMsg x1={90} x2={320} y={100} label="1. Request role + justification" color={cs.line} />
      <SeqMsg x1={320} x2={90} y={150} label="2. Grant active for a bounded duration" dashed color={cs.line} />
      <SeqMsg x1={90} x2={560} y={200} label="3. Sign in while grant is active" color={cs.blue} />
      <SeqMsg x1={560} x2={800} y={250} label="4. Issue session with its own TTL" color={cs.blue} />
      <SeqMsg x1={800} x2={90} y={300} label="5. Session credentials in use" dashed color={cs.blue} />
      <text x={320} y={345} textAnchor="middle" fill={cs.rose} fontSize="12" fontWeight="700">grant duration elapses → assignment removed</text>
      <SeqMsg x1={320} x2={560} y={370} label="6. New sign-in now denied" color={cs.rose} />
      <text x={20} y={420} fill={cs.muted} fontSize="13">Session credentials issued before expiry are unaffected: they remain valid until their own TTL ends.</text>
    </CsFigure>
  );
}

export function SecretSyncRotationDiagram() {
  return (
    <CsFigure
      eyebrow="SEQUENCE · SECRET MANAGEMENT"
      title="Secret sync and rotation, including the delay before a running pod sees a new value"
      blurb="A rotated secret reaches a pod's mounted files after a sync delay; it never reaches that pod's environment variables without a restart."
      titleId="secrets-seq-title"
      descId="secrets-seq-desc"
      descText="A rotation job in the secret store issues a new credential value while the old one is still valid, an overlap window so in-flight consumers do not break. External Secrets Operator polls the store on its own interval and updates the Kubernetes Secret object. For a pod that mounts the secret as a volume, the kubelet propagates the new value after its sync period, typically on the order of a minute, though some reports show longer delays; a subPath mount never receives updates at all. For a pod that reads the secret through an environment variable, the new value is never seen until the container restarts, because environment variables are fixed at container start."
      viewBox="0 0 900 480"
      caption="Sequence: a rotation job issues a new credential while the old one still works, an overlap window; External Secrets Operator polls the store and updates the Kubernetes Secret; a volume-mounted pod sees the new value after a kubelet sync delay, unless it uses subPath, which never updates; an environment-variable-sourced pod never sees the new value without a restart."
    >
      <CsArrowDefs idPrefix="cs" colors={[cs.line, cs.teal, cs.amber, cs.rose]} />
      <SeqActor x={90} label={["Secret store", "(rotation job)"]} />
      <SeqActor x={320} label={["External Secrets", "Operator"]} />
      <SeqActor x={560} label={["Kubernetes", "Secret object"]} />
      <SeqActor x={800} label={["Pod"]} />

      <path d="M90 90C130 90 130 110 90 110" stroke={cs.teal} strokeWidth="2" fill="none" markerEnd={A(cs.teal)} />
      <text x={140} y={104} fill={cs.ink} fontSize="12" fontWeight="600">1. Issue new value; old stays valid (overlap)</text>
      <SeqMsg x1={90} x2={320} y={150} label="2. Poll on sync interval" color={cs.line} />
      <SeqMsg x1={320} x2={560} y={200} label="3. Update Secret object" color={cs.line} />
      <SeqMsg x1={560} x2={800} y={250} label="4a. Volume mount: new value after kubelet sync delay" color={cs.amber} />
      <text x={680} y={280} textAnchor="middle" fill={cs.rose} fontSize="12" fontWeight="700">subPath mounts never receive this update</text>
      <SeqMsg x1={560} x2={800} y={320} label="4b. Env var: unchanged until container restarts" dashed color={cs.rose} />
      <text x={20} y={370} fill={cs.muted} fontSize="13">The overlap window is why rotation should issue-then-retire, not retire-then-issue:</text>
      <text x={20} y={392} fill={cs.muted} fontSize="13">in-flight consumers using the old credential keep working until they pick up the new one.</text>
      <text x={20} y={440} fill={cs.muted} fontSize="13">Capacity note: rotating 500 secrets on a 1-hour cycle is about 0.14 ESO-to-store API calls per second, fleet-wide.</text>
    </CsFigure>
  );
}
