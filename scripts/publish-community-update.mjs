const token = process.env.GITHUB_TOKEN;
const repository = process.env.GITHUB_REPOSITORY;
const issueNumber = Number(process.env.UCN_COMMUNITY_ISSUE || "6");
const timezone = "Asia/Tehran";

if (!token || !repository || !Number.isInteger(issueNumber)) {
  throw new Error("Missing GITHUB_TOKEN, GITHUB_REPOSITORY, or valid UCN_COMMUNITY_ISSUE.");
}

const [owner, repoName] = repository.split("/");
if (!owner || !repoName) throw new Error("GITHUB_REPOSITORY must be owner/repo.");

const visuals = {
  security: {
    url: "https://raw.githubusercontent.com/sina6565/Unified-Compute-Network/main/assets/ucn-security-guard.svg",
    alt: "SINA Ollama Guard security gateway architecture"
  },
  compute: {
    url: "https://raw.githubusercontent.com/sina6565/Unified-Compute-Network/main/assets/ucn-global-compute.svg",
    alt: "UCN distributed compute nodes"
  },
  community: {
    url: "https://raw.githubusercontent.com/sina6565/Unified-Compute-Network/main/assets/ucn-community-call.svg",
    alt: "Join the UCN open community"
  }
};

const content = {
  morning: [
    { title: "A listening address is not the same as public exposure", visual: "security", text: "An Ollama process bound to `0.0.0.0:11434` listens on all local IPv4 interfaces. That is an important risk signal, but it does not prove internet reachability: firewalls, NAT, and network policy may still block inbound traffic. UCN's design separates a fingerprint, observed reachability, and owner-verified authentication status.", question: "What evidence should a responsible exposure report include before calling a node publicly reachable?" },
    { title: "Node identity starts with the owner", visual: "security", text: "A public IP is not a participant. In UCN, a node should become eligible only after its owner installs the Guard, approves a clear policy, and proves possession of a locally generated key. Discovery must never silently turn into enrollment.", question: "Would you prefer short-lived enrollment tokens, mutual TLS certificates, or a hybrid for first-time node identity?" },
    { title: "A tunnel URL is not an identity system", visual: "security", text: "Cloud tunnels can avoid opening inbound ports, but possession of a tunnel URL alone does not authenticate a caller. The proposed UCN gateway adds explicit identity, authorization, credential rotation, and auditability before forwarding requests to a private Ollama endpoint.", question: "Which authentication mechanism would be simplest to operate on a personal phone or laptop?" },
    { title: "Least privilege for community compute", visual: "security", text: "A node that offers inference should not automatically grant model administration, shell access, file access, or unrestricted tool execution. UCN is exploring separate permissions for inference, model management, and node administration.", question: "Which permission boundaries should be mandatory in the first Guard release?" },
    { title: "Privacy-preserving node telemetry", visual: "security", text: "A useful provider registry needs health and capability signals, not a dossier about someone's device. The proposal favors coarse region only when opted in, measured performance, supported capabilities, and policy limits—while avoiding private LAN addresses and personal host data.", question: "What is the minimum telemetry needed to route reliably without invading node-owner privacy?" },
    { title: "Exposure, notification, enrollment: three separate steps", visual: "security", text: "UCN separates public-service observations from responsible notification and voluntary membership. A finding does not authorize probing, model requests, installation, or enrollment. The owner decides whether to act and whether to join.", question: "What should a trustworthy first-contact security notice contain—and what should it never include?" },
    { title: "Revocation is part of node identity", visual: "security", text: "A secure network must let an owner pause a node, revoke its credentials, rotate keys, and leave without waiting for an operator. Revocation should immediately remove the node from routing eligibility.", question: "Should owner-initiated revocation take effect immediately, even if active jobs are interrupted?" }
  ],
  midday: [
    { title: "Designing a minimal node manifest", visual: "compute", text: "A useful first registry record could contain a stable node ID, public-key fingerprint, owner policy version, supported capabilities, model IDs, resource limits, health timestamp, and verification state. Private keys and private LAN addresses never belong in the registry.", question: "Which field is missing from this proposed minimal node manifest?" },
    { title: "A provider adapter should describe capability, not marketing", visual: "compute", text: "Routing needs structured facts: modality, model ID, context limits, streaming support, input constraints, latency, quota, and verified terms. A provider should not be labeled production-ready merely because one request returned HTTP 200.", question: "Which capability field should every UCN adapter be required to publish first?" },
    { title: "Health checks without running user prompts", visual: "compute", text: "Node health can begin with a lightweight authenticated status check and recent heartbeat. We should not send arbitrary prompts or enumerate models on third-party nodes. Deeper validation belongs to the owner-controlled enrollment flow.", question: "What heartbeat interval balances fast failure detection with battery and bandwidth limits?" },
    { title: "Routing should respect owner policy", visual: "compute", text: "The orchestrator should compare verified capability, availability, latency, capacity, and policy before selecting a node. If a node disallows video, large context, or external-user traffic, the router must honor that restriction.", question: "Should owner policy be enforced only at the gateway, or independently re-checked by the orchestrator too?" },
    { title: "Mobile nodes need conservative resource budgets", visual: "compute", text: "Phones can contribute lightweight tasks, but battery, heat, memory, connectivity, and user activity matter. UCN should let owners set CPU/GPU, memory, bandwidth, charging-only, and quiet-hour limits—and pause automatically when thresholds are reached.", question: "Which mobile-node safeguards should be on by default: charging-only, thermal pause, battery floor, or all three?" },
    { title: "Measure quality before rewarding capacity", visual: "compute", text: "A declared GPU or model name is not enough to establish service quality. The network needs transparent, reproducible benchmarks for latency, throughput, error rate, and task-specific output checks, with owner consent and privacy limits.", question: "Which benchmark would best establish trust for a first community inference node?" },
    { title: "Build the smallest useful integration first", visual: "compute", text: "A practical sequence is a local Ollama gateway, a signed node identity, a small capability manifest, a health endpoint, and one orchestrator adapter. That is more valuable than claiming a global network before the trust and routing path works.", question: "Which of these five components would you prototype first, and what test would prove it works?" }
  ],
  evening: [
    { title: "What should UCN connect first?", visual: "community", text: "UCN's long-term scope includes text, image, audio, video, 3D, and general compute. The first release must stay narrow enough to test end-to-end. We are inviting the community to prioritize a real workload rather than a feature list.", question: "Which first workload would create the clearest value: text inference, image generation, speech, or a small coding task?" },
    { title: "What makes a node trustworthy?", visual: "community", text: "Online status is not trust. A useful reputation model may combine verified identity, uptime, latency, error rate, policy compliance, and owner-approved test results—without exposing private device information.", question: "Which two signals should matter most when selecting a new community node?" },
    { title: "Open governance needs measurable rules", visual: "community", text: "UCN is intended to remain open to providers, developers, researchers, and users. Governance proposals should define who can propose changes, how conflicts are handled, and how concentration of control is measured.", question: "What governance decision should be community-reviewed before the first public network beta?" },
    { title: "A fair compute network must show its costs", visual: "community", text: "Provider compensation should be based on verifiable work and transparent resource costs—not registration counts or self-reported capacity. Metering, settlement, and reward rules remain research topics until audited and tested.", question: "What usage evidence would you require before a provider earns a reward?" },
    { title: "Contribute without agreeing with every proposal", visual: "community", text: "The best open-source communities make it easy to challenge assumptions. UCN welcomes alternative designs, benchmarks, security reviews, adapter proposals, and small documentation fixes. Evidence and trade-offs matter more than agreement.", question: "What assumption in the current UCN architecture would you challenge first?" },
    { title: "Community compute should be opt-in by default", visual: "community", text: "Every participant should choose which models, workloads, hours, and resource limits they offer. They should be able to pause or leave the network at any time. Consent is a technical control, not just a checkbox in a policy document.", question: "Which owner control would make you comfortable contributing a personal device?" },
    { title: "Help turn the architecture into a tested prototype", visual: "community", text: "The repository now contains a security architecture proposal and an initial community hub. The next useful contributions are threat-model review, a Guard prototype, node identity design, and tests for policy enforcement.", question: "Which bounded contribution could you realistically help with: threat model, node manifest, gateway prototype, or test plan?" }
  ]
};

function partsInZone(date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", hourCycle: "h23"
  }).formatToParts(date);
  return Object.fromEntries(parts.filter(p => p.type !== "literal").map(p => [p.type, p.value]));
}

const now = new Date();
const p = partsInZone(now);
const hour = Number(p.hour);
const slot = hour < 12 ? "morning" : hour < 17 ? "midday" : "evening";
const dateKey = `${p.year}-${p.month}-${p.day}`;
const dayIndex = Math.floor((Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day)) - Date.UTC(Number(p.year), 0, 1)) / 86400000);
const marker = `<!-- ucn-community:${dateKey}:${slot} -->`;
const post = content[slot][dayIndex % content[slot].length];
const visual = visuals[post.visual];

const api = `https://api.github.com/repos/${owner}/${repoName}/issues/${issueNumber}/comments`;
const headers = {
  "Accept": "application/vnd.github+json",
  "Authorization": `Bearer ${token}`,
  "X-GitHub-Api-Version": "2022-11-28",
  "Content-Type": "application/json"
};

const existingResponse = await fetch(`${api}?per_page=100&sort=created&direction=desc`, { headers });
if (!existingResponse.ok) throw new Error(`Unable to read community comments: ${existingResponse.status} ${await existingResponse.text()}`);
const existing = await existingResponse.json();
if (existing.some(comment => comment.body?.includes(marker))) {
  console.log(`Already published ${dateKey} / ${slot}; skipping duplicate.`);
  process.exit(0);
}

const body = [
  marker,
  `![${visual.alt}](${visual.url})`,
  `## ${post.title}`,
  post.text,
  `**Community question:** ${post.question}`,
  `Read the [secure compute architecture](https://github.com/sina6565/Unified-Compute-Network/blob/main/docs/SECURE_COMPUTE_NETWORK.md) and [community contribution guide](https://github.com/sina6565/Unified-Compute-Network/blob/main/docs/COMMUNITY_GROWTH.md).`,
  `[Explore the UCN repository](https://github.com/sina6565/Unified-Compute-Network)`
].join("\n\n");

const response = await fetch(api, { method: "POST", headers, body: JSON.stringify({ body }) });
if (!response.ok) throw new Error(`Unable to publish community update: ${response.status} ${await response.text()}`);
const result = await response.json();
console.log(`Published ${dateKey} / ${slot}: ${result.html_url}`);
