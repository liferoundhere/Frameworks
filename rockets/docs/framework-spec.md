# ROCKETS Agent Responsibility Framework Specification

> **Source:** Extracted directly from Riley Brown's video [*I Finally Figured Out ChatGPT Dots (It's Scary Good)*](https://www.youtube.com/watch?v=djB-2L5STiA) and the official [ROCKETS Responsibilities Template](https://docs.google.com/spreadsheets/d/1GiyLyVMQPzhSSjCchDIZ1h2mFmseRIhhNjlQRZmx52g/edit), inspired by [Nick Baumann's post](https://x.com/nickbaumann_/status/2116302459358572942).

---

## 1. Core Thesis: Tasks vs. Responsibilities

Most AI agent overwhelm happens when users fire off dozens of ad-hoc tasks without ownership boundaries. The agent executes individual actions, but the human still carries the cognitive load of remembering what to check and when.

| Mode | How It Works | Example |
| :--- | :--- | :--- |
| **Task** | You ask once, then you must remember to ask again. The agent does the work, but you still own tracking it. | *"Update the deck and send it to Jamie."* |
| **Responsibility** | You hand off an entire job. The agent remembers, checks on its own schedule/triggers, acts within explicit boundaries, verifies quality, and notifies you only when it matters. | *"You're responsible for keeping my video editor unblocked."* |

---

## 2. The Seven ROCKETS Fields

Each responsibility is defined by seven explicit fields (one row per job in the template):

### **R — Responsibility**
- **Question:** What job should the agent own, and what outcome do you want?
- **Guidance:** Name a concrete, recurring digital job tied to a clear pain point and desired end state.
- **Example:** *"Keep my video editor unblocked."*

### **O — Operations & Scope**
- **Question:** Where should the agent look? Which sources and actions are allowed on its own, and what needs your approval?
- **Guidance:**
  - Explicitly list every data source, tool, channel, repo, or workspace to inspect.
  - Separate **autonomous actions** (safe, reversible, high-confidence) from **approval-gated actions** (external outreach, permission changes, publishing, merging, financial/hiring decisions).
  - *Rule:* If the agent cannot be right close to 100% of the time—or if an error would be detrimental—it must ask for approval before acting.
  - Include self-healing permission when safe (*"Fix a blocker directly when it can"*).
- **Example:** *"Check Slack, Gmail, Notion (Scripts) and ClickUp (Deals). Spin up a Codex session to open each shared doc in an incognito browser and confirm it really opens. Fix a blocker directly when it can. Never change permissions or contact anyone else without approval."*

### **C — Cadence & Triggers**
- **Question:** What event or schedule starts a run? Include the time zone.
- **Guidance:**
  - Specify recurring intervals (e.g., every 30 minutes, weekdays at 9 AM, 1st of every month) and/or event triggers (new upload, new GitHub issue, invoice 7 days past due, email from sponsor domain).
  - Always include an explicit **time zone** (e.g., `America/New_York`).
  - Include review cadences if applicable (e.g., *"Review every Friday until in a rhythm"*).
- **Example:** *"Every 30 minutes, including overnight (America/New_York)."*

### **K — Key Result**
- **Question:** What does good work / success look like? How will the agent check and verify its own work?
- **Guidance:**
  - Define objective, verifiable acceptance criteria (every blocker has an owner + action + source link; every claim links to a tested URL; progress is diffed against baseline).
  - Provide concrete references/examples of good output where quality is subjective (e.g., reference clips, house voice, last month's update).
  - Specify **completion / stop-reminder conditions** (e.g., *"Reminders stop only when confirmed fixed by human or later evidence"*).
  - Treat this field as living rules: **every human correction becomes a permanent rule in Key Result**.
- **Example:** *"Each blocker has a clear action, an owner and a source link. Reminders keep coming until Riley or later evidence confirms it's resolved."*

### **E — Engagement**
- **Question:** When and where should the agent notify you? When should it stay quiet?
- **Guidance:**
  - Route by urgency across channels (e.g., main chat thread, Slack channel/DM, SMS/text).
  - Reserve high-interruption channels (SMS/text) strictly for **emergencies**.
  - Explicitly state the **silence condition** (*"Stay quiet when everything is clear"*, *"Silent when fewer than 5 new comments"*).
  - Remember: *"Most runs should do nothing. A quiet check is a working check."*
- **Example:** *"Urgent alert in the main thread and over text: the missing item, the action and the link. Repeat unresolved blockers. Stay quiet when everything is clear."*

### **T — Term**
- **Question:** When should the job stop or come up for review? Is it temporary or ongoing?
- **Guidance:**
  - Distinguish **ongoing** responsibilities from **time-bounded** or **milestone-bounded** ones (e.g., *"Until Jan 1"*, *"72 hours, then stop"*, *"Until the role is filled"*, *"Ends when the trip ends"*, *"7 days per video"*).
  - Add periodic review checkpoints for evolving workflows (e.g., *"Ongoing, review Fridays until in a rhythm"*, *"Ongoing, review quarterly"*).
- **Example:** *"Ongoing."*

### **S — Status**
- **Question:** What is the current lifecycle state? Include the link to the actual check/automation and the last verified result.
- **Allowed Lifecycle States:**
  - `Proposed` — Drafted, not yet tested or turned on (always start here).
  - `Active` — Verified on at least one real test run and currently running on schedule/trigger.
  - `Blocked` — Missing access, credentials, broken tool, or unresolved dependency.
  - `Paused` — Temporarily stopped without deleting the row (must also stop the underlying schedule/check).
  - `Done` — Completed temporary responsibility or retired job.
- **Guidance:** Never mark a responsibility `Active` until you have visually inspected at least one real test run. Record the check link and date/summary of the last verified run.

---

## 3. Six-Step Setup & Lifecycle Workflow

| Step | Phase | Action |
| :---: | :--- | :--- |
| **0** | **Audit existing jobs** | Ask the agent what it is already watching/tracking. Keep, merge, or stop overlapping jobs before creating new ones. |
| **1** | **Pick one pain point** | Choose the single biggest recurring digital pain point you currently have to remember to check manually. |
| **2** | **Fill out one ROCKETS row** | Complete all 7 fields with concrete tool names, approval boundaries, schedules, and explicit time zone. Start Status as `Proposed`. |
| **3** | **Hand off and test once** | Point the agent at the row, have it check for overlap and missing info, configure the actual check, and run it once on real data (e.g., in a sandbox/Codex/computer session). Inspect the real output and fix access or instruction gaps. |
| **4** | **Turn it on** | Only after a verified run comes back right, flip Status to `Active` and log the check link + last verified run date. |
| **5** | **Refine & review weekly** | Review every Friday until it reaches a steady rhythm. Turn every correction into a rule inside `Key result`. If pausing or retiring, confirm the underlying scheduled check is stopped too. |

---

## 4. Rules of Thumb

1. **Ramp slowly:** Start with **1–2 responsibilities**, add ~2 per week, and level off around **10–12 active responsibilities** per person (or per agent manager).
2. **Gate imperfect actions:** If the agent cannot be right close to 100% of the time, require approval before acting.
3. **Quiet checks are healthy:** Most scheduled runs should do nothing—a quiet check is a working check.
4. **Protect urgent channels:** SMS/text is for emergencies only; send routine updates and digests to the main thread or dedicated channel.
5. **Pause, don't delete:** Setting Status to `Paused` stops execution while preserving the refined spec so you can restart cleanly later.
6. **Encode self-fixes in memory:** If the agent is safely able to resolve a blocker itself, explicitly grant that behavior in Operations/Scope and persistent memory.

---

## 5. Implications for a ROCKETS Prompt Generator

When generating prompts for any target agent platform (ChatGPT Dots, Codex, Claude, Antigravity, OpenClaw, custom multi-agent frameworks), a high-quality prompt generator should:

- **Enforce completeness across all 7 fields** and flag missing critical guardrails (e.g., missing time zone in `C`, missing approval boundary / "never do X" in `O`, missing silence rule in `E`, missing self-verification method in `K`).
- **Distinguish autonomy tiers** explicitly: *Read-only sources* → *Autonomous actions* → *Human-approval actions* → *Hard prohibitions*.
- **Separate channel routing** by severity: *Emergency/Urgent* vs. *Routine Digest/Main Thread* vs. *Stay Quiet*.
- **Support multiple prompt modes** (not just initial setup):
  1. **Responsibility System/Handoff Prompt** (compiling a ROCKETS spec into an executable agent prompt)
  2. **Audit / Discovery Prompt** (inventorying what an agent already tracks)
  3. **Test-Run / Dry-Run Prompt** (single real execution before activating)
  4. **Refinement Prompt** (turning feedback into permanent `Key result` rules)
  5. **Pause / Stop Prompt** (safe deactivation + schedule verification)
  6. **Weekly Health Check Prompt** (overlap, stale checks, unverified rows, retirement candidates)
