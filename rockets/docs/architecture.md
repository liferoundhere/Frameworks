# ROCKETS Prompt Compiler & Skill Generator — 3-Phase Architecture

This document defines the architecture and evolution path for the **ROCKETS Studio** application inside `rockets/app/`.

---

## Product Vision

Transform raw human operational pain points into reliable, bounded, self-verifying AI agent workflows across three incremental phases:

```text
Phase 1: Interactive Studio       Phase 2: AI-Guided Compiler       Phase 3: Skill Generator
───────────────────────────  ──▶  ───────────────────────────  ──▶  ────────────────────────
7-field structured builder        Plain-English pain point          Universal SKILL.md bundle
24 official presets               Interactive AI interview          YAML frontmatter + rules
Deterministic guardrail linter    Adversarial guardrail checks      Verification + scripts
Handoff / Lifecycle / TSV / JSON  Multi-provider adapter (BYOK)     ZIP export & multi-agent
```

---

## Tech Stack

- **Framework:** Next.js (App Router) + React + TypeScript
- **Styling:** Tailwind CSS v4 (daylight editorial mission-control UI with dark telemetry code panes)
- **Data Contract:** Shared canonical types aligned with [`../data/schema.json`](../data/schema.json) and seeded with all 24 examples from [`../data/examples.json`](../data/examples.json)
- **State Persistence (Phase 1):** Browser `localStorage` for user's local ROCKETS Roster, with full JSON & multi-row TSV import/export
- **AI Layer (Phase 2):** Server-side Next.js Route Handlers (`/api/ai/*`) backed by a provider-agnostic adapter (`src/lib/ai/provider.ts`):
  - Default provider: **Google Gemini** (`@google/genai`)
  - Optional providers: **OpenAI** and **Anthropic**
  - Key resolution: Server `.env` keys with optional per-session BYOK headers (never persisted to disk or logged)
- **Skill Packager (Phase 3):** Deterministic + AI-polished compiler targeting standard Agent Skills (`SKILL.md` with YAML frontmatter, autonomy matrix, triggers, verification loop, escalation table, and optional `references/` + `scripts/`) compatible with **Antigravity, Claude Code, Codex, and OpenClaw**.

---

## Directory Architecture (`rockets/app/`)

```text
rockets/app/
├── package.json
├── next.config.ts
├── tsconfig.json
└── src/
    ├── app/
    │   ├── layout.tsx                 # Fonts, metadata, global shell
    │   ├── page.tsx                   # Main ROCKETS Studio workspace
    │   ├── globals.css                # Design tokens & Tailwind base
    │   └── api/
    │       └── health/route.ts        # Phase 1 health endpoint (Phase 2 adds /api/ai/compile & /api/ai/interview)
    ├── lib/
    │   ├── rockets/
    │   │   ├── types.ts               # Canonical ROCKETS Responsibility, Linter, Compiler & Roster types
    │   │   ├── presets.ts             # All 24 official ROCKETS examples mapped to structured defaults
    │   │   ├── linter.ts              # Deterministic ROCKETS Guardrail Linter (readiness score + rule checks)
    │   │   ├── compiler.ts            # Prompt compilers: Handoff, 7 Lifecycle Prompts, Sheets TSV, JSON, SKILL.md preview
    │   │   └── storage.ts             # Local Roster persistence, import/export, 10–12 active cap helpers
    │   └── ai/
    │       └── provider.ts            # Phase 2 provider-agnostic adapter interface (Gemini default, OpenAI, Anthropic)
    └── components/
        ├── RocketsStudio.tsx          # Top-level workspace state & split layout
        ├── HeaderBar.tsx              # Navigation, phase roadmap pill, preset & roster triggers
        ├── LetterNav.tsx              # Interactive R-O-C-K-E-T-S step strip with health indicators
        ├── ResponsibilityForm.tsx     # Guided 7-field editor with quick chips & autonomy guardrails
        ├── OutputPanel.tsx            # Sticky live Guardrail Linter + tabbed compiled output viewer
        ├── PresetLibraryModal.tsx     # Searchable, filterable browser for all 24 official presets
        └── RosterDrawer.tsx           # Local roster management with 10–12 active cap gauge & bulk export
```

---

## Phase Breakdown

### Phase 1 — Interactive ROCKETS Studio (Current Build)
- **Guided 7-Field Builder:** Structured inputs + quick-add chips for all seven ROCKETS fields (`R`, `O`, `C`, `K`, `E`, `T`, `S`), with explicit autonomy tiers (*Sources*, *Allowed autonomously*, *Requires approval*, *Never do*), IANA timezone selection, verification criteria, and emergency vs. routine vs. silent engagement routing.
- **24 Official Presets:** Searchable library of every example from Riley Brown's official ROCKETS template across 6 categories, loadable into the builder in one click.
- **Live Guardrail Linter:** Real-time 0–100 readiness score checking Riley's core rules of thumb:
  1. Clear job & outcome defined (`R`)
  2. Data sources & tools named (`O`)
  3. Approval gate or hard prohibition explicit (`O` — *"If it can't be right ~100% of the time, ask first"*)
  4. Schedule/trigger AND explicit timezone defined (`C`)
  5. Objective success criteria & self-verification method (`K`)
  6. Explicit silence condition (`E` — *"A quiet check is a working check"*)
  7. Emergency channel protection (`E` — SMS/text reserved strictly for emergencies)
  8. Term / end condition or review cadence defined (`T`)
  9. Verified run logged before marking `Active` (`S`)
- **Multi-Format Compiler:**
  - **Handoff Prompt:** Ready-to-paste system/handoff prompt with platform presets (*Universal Agent*, *ChatGPT Dots*, *Coding Agent / Codex*).
  - **7 Lifecycle Prompts:** Audit, Add Row, Hand Off & Test, Local/Codex Test, Refine After Result, Pause/Stop, Weekly Health Check — dynamically hydrated from the current responsibility.
  - **Google Sheets TSV Row:** Tab-separated 7-column output that pastes cleanly into columns A–G of the official ROCKETS sheet.
  - **Canonical JSON:** Matches `rockets/data/schema.json`.
  - **SKILL.md Preview:** Live deterministic preview of the Phase 3 universal `SKILL.md` format (downloadable right away).
- **Local Roster Manager:** Save multiple responsibilities in `localStorage`, track active count against the recommended **10–12 cap**, pause/resume without deleting, and bulk export as TSV or JSON.

### Phase 2 — AI-Guided Prompt Compiler (Next)
- **Pain-Point Intake:** User enters 1–2 sentences describing a recurring annoyance or workflow gap.
- **Structured AI Interview:** Server-side route (`/api/ai/interview`) probes gaps across `R O C K E T S` (e.g., *"Which exact Slack channel should it read? Should it draft only or send? What happens when nothing is new?"*).
- **Adversarial Guardrail Critique:** AI stress-tests edge cases (missing access, rate spikes, false positives, duplicate alerts, silent failures) and proposes concrete `Operations & Scope` prohibitions and `Key Result` self-checks.
- **Provider Adapter (`src/lib/ai/provider.ts`):** Unified interface supporting **Gemini** (default via `@google/genai`), **OpenAI**, and **Anthropic**, configurable via `.env` or per-request BYOK header.

### Phase 3 — Universal Agent Skill Generator (Final Output)
- **Multi-File Skill Compiler:** Compiles a single responsibility—or a cohesive group of related responsibilities—into a complete skill directory:
  - `SKILL.md` with validated YAML frontmatter (`name`, `description`), concise trigger instructions, autonomy boundary table, execution loop, self-verification protocol, engagement routing, and failure/pause handling.
  - `references/rockets-spec.json` (machine-readable schema + rules).
  - `references/lifecycle-prompts.md` (customized audit, test, refine, pause, and weekly health prompts).
  - Optional starter verification/check scripts for coding agents.
- **Direct Export:** One-click `.zip` download ready to drop into `.agents/skills/`, `.claude/skills/`, or Antigravity plugins, plus skill lint verification (name slug rules, frontmatter validity, token-budget check).
