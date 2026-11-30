# UCN Community Engagement Plan

## Purpose

Build a genuine contributor community around **Unified Compute Network (UCN)**, an open-participation initiative within the SINA AI STUDIO ecosystem.

The goal is useful technical discussion and real contributions—not vanity metrics, repetitive promotion, or unsolicited mass messaging.

## Three daily editorial windows

Prepare one distinct, useful community update for each window:

- **Morning — Learn:** a short technical insight, architecture sketch, open question, or project milestone.
- **Midday — Build:** a concrete implementation detail, code/design challenge, benchmark, or request for a focused contribution.
- **Evening — Discuss:** a community poll-style question, trade-off comparison, contributor spotlight (with permission), or recap of useful feedback.

Each post should:
1. Add new information rather than repeat the previous post.
2. Include one relevant diagram or visual hosted in this repository.
3. Link to the relevant documentation, issue, or pull request.
4. Ask one specific, answerable question or propose one bounded contribution.
5. Label proposals, prototypes, and implemented features accurately.
6. Credit contributors only with their consent.
7. Avoid claims of guaranteed earnings, free unlimited compute, or production readiness that have not been verified.

## Suggested editorial rotation

- Monday: network architecture and interoperability.
- Tuesday: Ollama Guard, identity, and node security.
- Wednesday: provider adapters and capability discovery.
- Thursday: distributed compute, scheduling, and reliability.
- Friday: benchmarks, cost transparency, and provider economics.
- Saturday: developer contributions and open-source reuse.
- Sunday: weekly progress, decisions, and next priorities.

## Community conduct

- Prefer GitHub Discussions for open-ended conversation when enabled; use a single clearly scoped issue when Discussions are unavailable.
- Do not create multiple duplicate issues or flood unrelated issue threads.
- Do not tag or mention people repeatedly without a clear reason.
- Never publish discovered third-party IP addresses, vulnerability details, or contact information in promotional posts.
- Report possible exposures privately and responsibly.
- Keep all enrollment opt-in and owner-controlled.

## Automation policy

Scheduled publishing should create a draft or publish only to the approved UCN community destination. Before posting, check recent activity to avoid duplicates, verify links, and ensure the visual exists in the repository. If the platform or permissions are unavailable, prepare the draft and report the blocker rather than claiming it was published.

## Success measures

Track substantive replies, first-time contributors, accepted issues/PRs, provider adapter proposals, completed security fixes, and returning participants. Do not optimize for raw comment volume alone.

## Repository automation

The repository includes a scheduled GitHub Actions publisher at `.github/workflows/ucn-community-updates.yml`. It publishes one distinct update to the Community Hub issue at approximately 08:00, 15:00, and 19:00 Asia/Tehran time, using repository-hosted SVG visuals and a rotating editorial calendar. A date/slot marker prevents duplicate publication if a scheduled job is retried.

The workflow uses the repository-provided `GITHUB_TOKEN`; no external API key or paid posting service is required. GitHub Actions must be enabled for the repository, and scheduled runs may be delayed by GitHub. The workflow can also be started manually from the Actions tab.
