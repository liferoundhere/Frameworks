# ROCKETS Agent Responsibility Framework — Prompt Compiler & Skill Studio

A 3-phase system based on the **ROCKETS** framework for handing off ongoing **responsibilities** (not just one-off tasks) to persistent AI agents:

1. **Phase 1 (Built now):** Interactive **ROCKETS Studio** web app (`app/`) — 7-field guided builder, all 24 official presets, live guardrail linter, Handoff + 7 Lifecycle prompt compilers, Google Sheets TSV row/roster export, canonical JSON, local Roster manager, and Phase 3 `SKILL.md` preview.
2. **Phase 2 (Next):** AI-Guided Prompt Compiler — provider-agnostic adapter (Gemini default + OpenAI / Anthropic, `.env` or BYOK) that interviews your pain point and hardens guardrails.
3. **Phase 3 (Final Output):** Universal Agent Skill Generator — compiles verified responsibilities into drop-in `SKILL.md` bundles for Antigravity, Claude Code, Codex, and OpenClaw.

## Sources

- **Video walkthrough:** Riley Brown — [*I Finally Figured Out ChatGPT Dots (It's Scary Good)*](https://www.youtube.com/watch?v=djB-2L5STiA) (Dec 4, 2026)
- **Official template:** [ROCKETS Responsibilities Template (Google Sheets)](https://docs.google.com/spreadsheets/d/1GiyLyVMQPzhSSjCchDIZ1h2mFmseRIhhNjlQRZmx52g/edit)
- **Original concept inspiration:** [Nick Baumann's post on X](https://x.com/nickbaumann_/status/2116302459358572942)

## The 7 ROCKETS Fields

| Letter | Field | Core Question |
| :---: | :--- | :--- |
| **R** | **Responsibility** | What job should the agent own, and what outcome do you want? |
| **O** | **Operations & Scope** | Where should it look? What can it do autonomously, and what requires approval? |
| **C** | **Cadence & Triggers** | What schedule or event starts a check? (Always include time zone.) |
| **K** | **Key Result** | What does good work look like, and how will the agent verify its own output? |
| **E** | **Engagement** | When and where should it notify you, and when should it stay quiet? |
| **T** | **Term** | Is this temporary or ongoing? When does it stop or come up for review? |
| **S** | **Status** | Lifecycle state (`Proposed`, `Active`, `Blocked`, `Paused`, `Done`) + check link and last verified run. |

## Folder Structure

```text
rockets/
├── README.md                      # This overview
├── docs/
│   ├── framework-spec.md          # Complete ROCKETS specification, setup workflow, and rules of thumb
│   ├── architecture.md            # 3-phase architecture & evolution roadmap
│   └── deployment.md              # Hostinger VPS & Synology NAS Docker deployment runbook
├── data/
│   ├── schema.json                # JSON Schema for a ROCKETS responsibility definition
│   └── examples.json              # All 24 official ROCKETS examples (6 categories) as structured JSON
├── templates/
│   └── lifecycle-prompts.md       # The 7 official ROCKETS lifecycle prompt templates
└── app/                           # Phase 1 Next.js + TypeScript + Tailwind web studio + Docker setup
```

## Deploying (Hostinger VPS or Synology NAS)

See [`docs/deployment.md`](./docs/deployment.md) for step-by-step instructions using `docker-compose.yml` (Hostinger VPS / Coolify / Dokploy / SSH) or `docker-compose.synology.yml` (Synology Container Manager pulling the multi-arch `ghcr.io/liferoundhere/rockets-studio:latest` image built by GitHub Actions).
