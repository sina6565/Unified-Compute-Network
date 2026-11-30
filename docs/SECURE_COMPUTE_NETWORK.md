# Secure, Opt-In Compute Network

This document proposes how UCN can grow from provider adapters into a community-operated network of independently owned compute nodes. It is an architecture proposal, not a claim that node enrollment, discovery, scanning, or production security is already implemented.

## Goals

- Let an owner voluntarily contribute an Ollama instance or another supported compute provider.
- Keep every node under its owner's control, with explicit resource, workload, and availability limits.
- Protect model endpoints behind authenticated gateways.
- Give the orchestrator verifiable capability, health, latency, and usage information.
- Support mobile, desktop, GPU, and cloud nodes through one provider contract.

## Product boundaries

### 1. Exposure Intelligence

Purpose: identify potentially exposed services using licensed/public search sources, owner-submitted assets, and authorized assessments.

Signals may include a service fingerprint, an observed public address and port, a response signature, and historical exposure observations. A bind address such as `0.0.0.0:11434` is a local listening configuration; it is not directly observable from an external scan. It means the process listens on all local IPv4 interfaces. It does **not** prove that the service is reachable from the public internet: routing, NAT, security groups, and firewalls may still block it.

Classification must distinguish:
- **Observed service:** a fingerprint suggests Ollama or another supported service.
- **Potential exposure:** public reachability appears possible or was observed by a trusted source.
- **Authentication not established:** available evidence does not establish an authentication layer.
- **Owner-verified finding:** the owner has confirmed the configuration or completed an authorized check.

A fingerprint or open port alone must never be reported as proof of a vulnerable, unauthenticated server.

### 2. Responsible notification

- Use published security contacts, vulnerability disclosure policies, or owner-provided contact details.
- Send a concise, evidence-based, rate-limited notice with the observation time, source, uncertainty, and remediation guidance.
- Do not brute-force, enumerate models, submit prompts, download model data, or access private resources on third-party systems.
- Do not repeatedly contact an owner who has opted out or has not provided a valid reporting channel.
- Keep a suppression list and an auditable notification history.

### 3. SINA Ollama Guard

Guard is an owner-installed gateway/agent. It is not installed remotely by scanning an IP.

- Bind Ollama to loopback or a private interface where possible.
- Place an authenticated reverse proxy or local gateway in front of Ollama.
- Keep the Ollama upstream port private; firewall public inbound access to it.
- Require TLS for remote traffic and strong per-node credentials. Prefer mutual TLS or short-lived, scoped credentials for node-to-gateway communication.
- Support credential rotation and immediate revocation.
- Enforce per-node permissions, request-size limits, rate limits, quotas, and audit logs.
- Separate inference permissions from administrative actions such as model pull/delete and server configuration.
- Never place long-lived secrets in browser code, public repository files, or community posts.

A Cloudflare Tunnel or other outbound tunnel can avoid opening an inbound port, but the tunnel URL alone is not authentication. Put an authenticated access policy or SINA Gateway in front of the service.

### 4. Voluntary node enrollment

1. The owner opens the official UCN enrollment page or runs the signed installer from a trusted release.
2. The installer explains exactly what data is collected, what workloads may run, and what resources can be used.
3. The owner explicitly chooses capabilities, allowed models, CPU/GPU/RAM limits, bandwidth, operating hours, and whether the node may serve external requests.
4. The node generates its own key pair locally and obtains a one-time enrollment challenge.
5. UCN verifies the challenge and registers the public key, owner consent record, node capabilities, and policy.
6. The owner can pause, restrict, rotate credentials, export logs, or leave the network at any time.

No third-party IP discovered by Exposure Intelligence is enrolled automatically. Discovery, notification, and network membership are separate states.

## Node lifecycle

`DISCOVERED -> OWNER_NOTIFIED -> OWNER_CONSENTED -> ENROLLMENT_PENDING -> VERIFIED -> ACTIVE`

Additional states: `PAUSED`, `REVOKED`, `OFFLINE`, and `QUARANTINED`.

Only owner-consented and verified nodes can become `ACTIVE`.

## Provider record (proposed)

A future registry record should include:
- stable node ID and public-key fingerprint (never the private key);
- owner consent and policy version;
- declared and measured capabilities;
- supported model IDs and modalities;
- region at a coarse level, if the owner opts in;
- health, latency, capacity, and last-seen timestamps;
- rate limits, quotas, and availability windows;
- verification status and audit references.

Avoid publishing a node's private LAN address, personal contact details, precise location, secrets, or sensitive host metadata.

## Routing and trust

The orchestrator should route only to active nodes whose verified capabilities and owner policies satisfy the request. Use least privilege, task isolation, timeouts, output validation, per-node quotas, and circuit breakers. Treat node-provided metadata and model outputs as untrusted input. Never assume that a registered provider is trustworthy merely because it is online.

For untrusted community nodes, begin with low-risk inference workloads and sandboxed execution. Do not route secrets, personal data, or privileged tool access to a community node by default.

## Proposed implementation sequence

1. Threat model, data schema, and owner-consent UX.
2. Local Ollama Guard prototype with loopback upstream and authenticated gateway.
3. Node identity, enrollment challenge, credential rotation, and revocation.
4. Capability/health registry and a read-only node dashboard.
5. Orchestrator adapter and policy-aware routing.
6. Exposure Intelligence ingestion from permitted sources and responsible notification workflow.
7. Audited metering and transparent provider compensation design.

## Community review questions

- Should the first Guard release be a standalone reverse proxy, a local agent, or both?
- Which node identity standard should UCN adopt (mTLS certificates, signed JWTs, or a hybrid)?
- What minimum attestation is realistic for personal devices without invasive telemetry?
- Which workloads are safe for community-contributed nodes, and which must remain opt-in?
- How should privacy-preserving reputation and service verification work?

All components above remain proposals until implemented, tested, reviewed, and documented as production-ready.
