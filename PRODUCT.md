# Product


Current public page: the landing hero, a Vision section with three value pillars,
and an animated conceptual diagram of ahu coordination, MCP, plugins, and worktrees. Ahu remains in closed beta, with public access coming soon.
The session walkthrough, integrations, network map, and former closing section
are retained in source but are not rendered or linked on the public page.
Older detailed descriptions below document those retained components.

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Developers who already run coding agents (Claude Code, Codex, OpenCode, Antigravity CLI) and want several of them working in parallel on one repository without losing track of who did what, with which model, under which instructions. They evaluate the site from a laptop, usually between terminal sessions, and judge it the way they judge a CLI: by precision, honesty about limits, and whether the commands look real.

## Product Purpose

moai-agent.com is the public home of `ahu`, a Rust CLI that launches repository-defined coding agents in fresh Git worktrees, in the current terminal, through an optional session-host plugin, or unattended in headless mode. The site explains why ahu exists, how it works during closed beta. Success: a visiting developer understands the mechanism (repo-pinned agent identity + separate Git worktree per task + context kept in the repository), and understands that public access is coming soon.

## Positioning

An ahu agent is a named, reviewable identity (name, harness, exact model, instructions) that lives in the repository and never silently changes. Launches use the configured harness and model or fail with an actionable error; ahu never substitutes. It defers to each harness's native conventions instead of imposing a lowest-common-denominator layout, and it says what it cannot see rather than claiming a complete context picture.

## Operating Context

- Git checkout, `.worktrees/` per task on `ahu/<agent>/<task-id>` branches.
- Current-terminal interactive sessions by default; optional external cmux session-host plugin; headless supervisor needs no terminal plugin.
- Agent manifests in `.agents/ahu/agents/*.md`; project policy in `.agents/ahu/config.md`, shared through Git (ahu never stages, commits, or pushes).
- Issue tracking is optional. GitHub skills use `gh`; optional executable plugins provide structured operations. Provider APIs, authentication and issue transitions stay outside core.

## Capabilities and Constraints

- Commands: `ahu`, `ahu @agent [prompt]`, `ahu doctor`, `ahu agents`, `ahu launch @agent` (backward-compatible), `ahu tasks`, `ahu task`, `ahu result`, `ahu focus`, `ahu cancel`, `ahu explain`, `ahu mcp serve`.
- Prompt delivery in nonce-bearing sections (contract, state, instructions, task); prompt text, not an enforced system prompt.
- Headless child dispatch requires explicit host grants.
- Harness authentication stays native. Optional decision services may use explicitly configured credentials. ahu installs no harnesses; plugin grants are not OS confinement.
- Ahu is in closed beta; public access is coming soon. Product source repositories are private. The public website has no installation or setup guidance or links to private repositories.
- One page for as long as possible. Static export (Next.js `output: "export"`) on GitHub Pages; no backend.

## Brand

Modelled on or13.io's `/brand` page: why it exists, what it does, how it does it. ahu comes from the same maker as or13.io and inherits that site's aesthetic (see DESIGN.md, Aesthetic Lineage).

### Why does ahu exist?

Coding agents are multiplying, and an agent's name stops meaning anything the moment its harness, model, or instructions change quietly.

### What does ahu do?

TLDR: ahu launches named coding agents, each pinned to its harness and model, in a fresh Git worktree per task.

- **Identity in the repo.** An agent is a reviewed file, not a setting on someone's laptop.
- **A worktree per task.** Parallel agents never share a working copy.
- **Context in the repository.** Each agent's instructions are a file in the repo, and ahu writes its skills there for review.

### How does ahu do it?

- **I. Same name, same agent.** Harness, model, and instructions are pinned; drift is shown before launch.
- **II. Fail loudly.** A missing harness or model stops the launch. ahu never substitutes.
- **III. Say what you can't see.** Coverage gaps are reported, never papered over.

### Personality

**Precise · Honest · Crafted.** Inherited from or13.io's "Bold · Experimental · Crafted", turned toward a tool: the craft still shows, but every claim matches what ahu does, and every example is labelled as one.

### Anti-references

- Generic AI-slop or template SaaS landing pages (or13.io's first anti-reference).
- Crypto/web3 hype: neon gradients, glossy 3D-for-3D's-sake. Effects must read as engineering.
- Over-designed portfolio: effects that bury the message. Every effect earns its place against legibility.
- Dev-tool clichés: feature grids, fake terminal output, benchmark bragging.

## Brand Commitments

- Name `moai-agent`; CLI `ahu` (lowercase). Moai emoji 🗿 is the favicon; the org portrait is the share image.
- Existing identity: black ground, GPU particle globe shaped into a moai head, CRT glitch post-process. The particle moai stays as the hero.
- Voice: extremely minimal text, just enough to sell the idea and raise curiosity. No SaaS marketing tone, no overclaiming, no emoji as icons.

## Evidence on Hand

- Previously published ahu command examples and product descriptions.
- Historical synthetic walkthrough command syntax: `ahu @agent [prompt]` (no prompt opens the launcher with the agent preselected), the backward-compatible `ahu launch @agent`, `ahu doctor`, `ahu agents` with drift status, and compact `ahu tasks`.
- Licensed or13.io media library (videos and photographs in `public/media/`).
- Examples on the site are synthetic: never publish real task IDs, terminal output, execution traces, or local paths.
- No users, testimonials, benchmarks, or adoption numbers. Do not invent them.
- The "why" paraphrases the maintainer's own design principles; keep private planning material off the site.

## Product Principles

1. Identity is stable: same name means same harness, model, and instructions.
2. Fail loudly instead of substituting.
3. The repository owns agent configuration; changes are reviewable Git diffs.
4. Defer to each harness's native conventions.
5. Say what you cannot see.
6. Signal over spectacle (from or13.io): a high-signal scan must resolve in seconds; legibility outranks flourish.

## Integration architecture and release accuracy

Keep ahu a thin wrapper for harness launch, task/attempt state, worktree lifecycle,
MCP coordination and bounded telemetry/evaluation. Prefer skills using existing
CLIs; add external executable plugins only for required machine-readable contracts.
Do not imply cmux, GitHub, automatic issue synchronization or a provider registry
is part of core. Harness adapters remain compiled into ahu today.

The plugin section describes the v0.11 release candidate until publication is
verified. Historical
synthetic terminal artwork is illustrative, not a certification of current
harness versions or full telemetry coverage. Missing usage/cost observations are
unknown, not zero. No live task or private roadmap content belongs on the site.
