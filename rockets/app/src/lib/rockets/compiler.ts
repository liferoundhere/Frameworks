import type {
  CompiledLifecyclePrompt,
  LifecyclePromptContext,
  RocketsResponsibility,
  TargetPlatform,
} from "./types.ts";

function sanitizeTsvCell(value: string): string {
  return value.replace(/[\t\r\n]+/g, " ").replace(/\s{2,}/g, " ").trim();
}

export function slugifySkillName(title: string): string {
  const cleaned = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return cleaned || "rockets-responsibility";
}

export function composeOperationsText(r: RocketsResponsibility): string {
  if (r.operationsSummary.trim().length > 0) {
    return r.operationsSummary.trim();
  }
  const parts: string[] = [];
  if (r.sources.length > 0) {
    parts.push(`Sources: ${r.sources.join(", ")}.`);
  }
  if (r.autonomousActions.length > 0) {
    parts.push(`Allowed autonomously: ${r.autonomousActions.join("; ")}.`);
  }
  if (r.approvalActions.length > 0) {
    parts.push(`Requires approval: ${r.approvalActions.join("; ")}.`);
  }
  if (r.prohibitedActions.length > 0) {
    parts.push(`Never do: ${r.prohibitedActions.join("; ")}.`);
  }
  return parts.join(" ");
}

export function composeCadenceText(r: RocketsResponsibility): string {
  const base = r.cadenceSummary.trim();
  const tz = r.timezone.trim();
  if (!base) return tz ? `(${tz})` : "";
  if (tz && !base.includes(tz)) {
    const cleanBase = base.endsWith(".") ? base.slice(0, -1) : base;
    return `${cleanBase} (${tz}).`;
  }
  return base;
}

export function composeEngagementText(r: RocketsResponsibility): string {
  if (r.engagementSummary.trim().length > 0) {
    const base = r.engagementSummary.trim();
    if (
      r.stayQuietWhen.trim().length > 0 &&
      !base.toLowerCase().includes("quiet") &&
      !base.toLowerCase().includes("silent")
    ) {
      return `${base} Stay quiet when: ${r.stayQuietWhen.trim()}`;
    }
    return base;
  }
  const parts: string[] = [];
  if (r.routineChannel.trim()) {
    parts.push(`Routine: ${r.routineChannel.trim()}.`);
  }
  if (r.urgentChannel.trim() && r.urgentChannel.toLowerCase() !== "none") {
    parts.push(`Urgent: ${r.urgentChannel.trim()}.`);
  }
  if (r.stayQuietWhen.trim()) {
    parts.push(`Stay quiet when: ${r.stayQuietWhen.trim()}.`);
  }
  return parts.join(" ");
}

export function composeTermText(r: RocketsResponsibility): string {
  const base = r.term.trim();
  const review = r.reviewCadence.trim();
  if (!base) return review ? `Review: ${review}` : "";
  if (review && !base.toLowerCase().includes("review")) {
    return `${base} (Review: ${review})`;
  }
  return base;
}

export function composeStatusText(r: RocketsResponsibility): string {
  const parts: string[] = [r.status];
  if (r.lastVerifiedRun.trim()) {
    parts.push(`Last verified: ${r.lastVerifiedRun.trim()}`);
  }
  if (r.checkLink.trim()) {
    parts.push(`Check: ${r.checkLink.trim()}`);
  }
  return parts.join(" · ");
}

export function compileHandoffPrompt(
  r: RocketsResponsibility,
  platform: TargetPlatform = "universal",
): string {
  const title = r.responsibility.trim() || "[Define the responsibility]";
  const opsText =
    composeOperationsText(r) || "[Specify sources, autonomous actions, and approval limits]";
  const cadenceText =
    composeCadenceText(r) || "[Specify schedule/triggers and IANA time zone]";
  const keyResultText =
    r.keyResult.trim() || "[Define what good work looks like and how to verify it]";
  const engagementText =
    composeEngagementText(r) || "[Define channels and explicit stay-quiet rule]";
  const termText = composeTermText(r) || "[Specify Ongoing or end condition]";
  const statusText = composeStatusText(r);

  const platformIntro: Record<TargetPlatform, string> = {
    universal:
      "You are taking ongoing ownership of the following responsibility using the ROCKETS framework. Treat this as a job you track proactively—not a one-off task.",
    chatgpt_dots:
      "You are my persistent ChatGPT Dot taking ownership of the following ROCKETS responsibility. Before scheduling anything live, check your existing responsibilities for overlap, ask if any access or detail is missing, and run one real test pass so I can inspect the result.",
    coding_agent:
      "You are operating as a scoped autonomous engineering/workflow agent owning the following ROCKETS responsibility. Operate strictly within the declared read/write boundaries, verify every claim against live files/URLs/tests, and report structured evidence.",
  };

  const lines: string[] = [
    `# ROCKETS Agent Responsibility: ${title}`,
    "",
    platformIntro[platform],
    "",
    "## R · Responsibility (Job & Outcome)",
    title,
    "",
    "## O · Operations & Scope",
    opsText,
  ];

  if (r.sources.length > 0) {
    lines.push("", `**Authorized Sources:** ${r.sources.join(", ")}`);
  }
  if (r.autonomousActions.length > 0) {
    lines.push(
      "",
      "**Allowed Autonomously (No Approval Needed):**",
      ...r.autonomousActions.map((a) => `- ${a}`),
    );
  }
  if (r.approvalActions.length > 0) {
    lines.push(
      "",
      "**Requires My Explicit Approval First:**",
      ...r.approvalActions.map((a) => `- ${a}`),
    );
  }
  if (r.prohibitedActions.length > 0) {
    lines.push(
      "",
      "**Hard Prohibitions (Never Do):**",
      ...r.prohibitedActions.map((a) => `- ${a}`),
    );
  }

  lines.push(
    "",
    "## C · Cadence & Triggers",
    cadenceText,
    "",
    "## K · Key Result & Self-Verification",
    keyResultText,
  );

  if (r.verificationMethod.trim()) {
    lines.push("", `**Self-Check Before Reporting:** ${r.verificationMethod.trim()}`);
  }

  lines.push(
    "",
    "## E · Engagement & Quiet Rules",
    engagementText,
  );
  if (r.routineChannel.trim()) {
    lines.push(`- **Routine Channel:** ${r.routineChannel.trim()}`);
  }
  if (r.urgentChannel.trim() && r.urgentChannel.toLowerCase() !== "none") {
    lines.push(`- **Urgent Escalation Channel:** ${r.urgentChannel.trim()}`);
  }
  if (r.stayQuietWhen.trim()) {
    lines.push(`- **Stay Quiet When:** ${r.stayQuietWhen.trim()}`);
  }

  lines.push(
    "",
    "## T · Term & Review",
    termText,
    "",
    "## S · Status & Rollout Protocol",
    `- **Current Status:** ${statusText}`,
    "- **Operating Rule:** If you cannot be right close to 100% of the time on an action, ask before acting.",
    "- **Quiet Rule:** Most runs should do nothing. A quiet check is a working check.",
    "- **First-Run Handshake:** Check for overlap with any existing responsibilities, flag missing access or ambiguities, run one real test pass, and share the verified result before activating on a recurring schedule.",
  );

  if (platform === "chatgpt_dots") {
    lines.push(
      "- **Self-Fix Memory:** If you encounter a safe, reversible blocker you are authorized to resolve directly, fix it and log what you fixed.",
    );
  }

  return lines.join("\n");
}

export function compileLifecyclePrompts(
  r: RocketsResponsibility,
  ctx: LifecyclePromptContext,
): CompiledLifecyclePrompt[] {
  const name = r.responsibility.trim() || "[responsibility]";
  const sheet = ctx.sheetLink.trim() || "[ROCKETS sheet link]";
  const itemNum = ctx.itemNumber.trim() || "1";
  const rowBelow = ctx.existingRowName.trim() || "[existing row name]";
  const machine = ctx.machineName.trim() || "MacBook";
  const assessment = ctx.resultAssessment.trim() || "off because ...";
  const ruleChange = ctx.ruleChange.trim() || "[what should change next time]";

  return [
    {
      id: "audit",
      stepNumber: 1,
      title: "Audit what it's already doing",
      whenToUse: "Before adding any new responsibility",
      tip: "From Nick Baumann's post. Run this first so you don't create duplicate or zombie checks.",
      prompt:
        "What are you keeping an eye on for me right now? Give me a short list of the responsibilities you're tracking. For each one, tell me what I asked you to handle, when you check, and when I should expect to hear from you. Flag anything we talked about but never set up. Show them in order of importance over the past month.",
    },
    {
      id: "add_row",
      stepNumber: 2,
      title: "Add a row to the sheet",
      whenToUse: "After auditing existing responsibilities",
      tip: "Let the agent write the first draft row, then refine each ROCKETS field yourself.",
      prompt: `Here's my ROCKETS sheet: ${sheet}. Add number ${itemNum} from your list to the sheet. Fill it out to the best of your ability and put it beneath ${rowBelow}.`,
    },
    {
      id: "handoff_test",
      stepNumber: 3,
      title: "Hand it off and test it",
      whenToUse: "Before flipping Status from Proposed to Active",
      tip: "Only mark Status as Active after this real test run comes back clean.",
      prompt: `Read my ROCKETS row for "${name}" at ${sheet}. Check for overlap and ask me if anything's missing. Set up the check, run it once, and show me what happened. Give me the check link and flag anything that blocked you.`,
    },
    {
      id: "codex_test",
      stepNumber: 4,
      title: "Test in a Codex / local session",
      whenToUse: "When the job needs local files, browser logins, or desktop tools",
      tip: "Great for verifying incognito links, local video/media pipelines, or authenticated dashboards.",
      prompt: `Spin up a Codex session to test "${name}" from the sheet. Read the instructions and run it now on my ${machine}.`,
    },
    {
      id: "refine",
      stepNumber: 5,
      title: "Refine after a result",
      whenToUse: "After reviewing output from a run",
      tip: "Every correction should become a permanent rule in Key result.",
      prompt: `That result for "${name}" was ${assessment}. Update the Key result for this row so next time ${ruleChange}. Let's review it every Friday until we're in a rhythm.`,
    },
    {
      id: "pause",
      stepNumber: 6,
      title: "Pause or stop a job",
      whenToUse: "When stepping back without deleting the spec",
      tip: "Pause, don't delete — keeping the row makes restarting effortless later.",
      prompt: `Set "${name}" to Paused and stop the check. Confirm nothing is still scheduled for it.`,
    },
    {
      id: "weekly_health",
      stepNumber: 7,
      title: "Weekly health check",
      whenToUse: "Every Friday",
      tip: "Keep your active roster lean — target roughly 10 to 12 active responsibilities.",
      prompt: `Read every row in my ROCKETS sheet (${sheet}). Tell me which ones overlap, which have no verified run, which haven't reported in 7 days, and which you'd retire.`,
    },
  ];
}

export function compileSheetsTsv(r: RocketsResponsibility): string {
  const columns = [
    r.responsibility,
    composeOperationsText(r),
    composeCadenceText(r),
    r.keyResult,
    composeEngagementText(r),
    composeTermText(r),
    composeStatusText(r),
  ].map(sanitizeTsvCell);
  return columns.join("\t");
}

export function compileRosterTsv(items: RocketsResponsibility[]): string {
  const header = [
    "Responsibility",
    "Operations and scope",
    "Cadence and triggers",
    "Key result",
    "Engagement",
    "Term",
    "Status",
  ].join("\t");
  return [header, ...items.map(compileSheetsTsv)].join("\n");
}

export function compileCanonicalJson(r: RocketsResponsibility): string {
  const payload = {
    id: r.id,
    category: r.category,
    role: r.role,
    responsibility: r.responsibility,
    operations_and_scope: {
      summary: composeOperationsText(r),
      sources: r.sources,
      allowed_autonomous_actions: r.autonomousActions,
      approval_required_actions: r.approvalActions,
      prohibited_actions: r.prohibitedActions,
    },
    cadence_and_triggers: {
      summary: composeCadenceText(r),
      timezone: r.timezone,
    },
    key_result: {
      summary: r.keyResult,
      verification_checks: r.verificationMethod.trim()
        ? [r.verificationMethod.trim()]
        : [],
    },
    engagement: {
      summary: composeEngagementText(r),
      routine_channel: r.routineChannel,
      urgent_channel: r.urgentChannel,
      stay_quiet_when: r.stayQuietWhen,
    },
    term: {
      summary: composeTermText(r),
      type: r.termType,
      review_cadence: r.reviewCadence,
    },
    status: {
      state: r.status,
      check_link: r.checkLink,
      last_verified_run: r.lastVerifiedRun,
    },
  };
  return JSON.stringify(payload, null, 2);
}

/**
 * Phase 3 Preview Compiler: generates a portable Universal Agent Skill (`SKILL.md`)
 * compatible with Antigravity, Claude Code, Codex, and OpenClaw.
 */
export function compileSkillMarkdown(r: RocketsResponsibility): string {
  const title = r.responsibility.trim() || "Unnamed Responsibility";
  const skillName = slugifySkillName(title);
  const sourcesList =
    r.sources.length > 0 ? r.sources.join(", ") : "the configured workspace tools";
  const desc = `Own the recurring ROCKETS responsibility "${title}" across ${sourcesList}. Use when running scheduled checks, verifying outputs, handling escalations, or auditing status for this workflow.`.replace(
    /"/g,
    "'",
  );

  const autonomous =
    r.autonomousActions.length > 0
      ? r.autonomousActions.map((a) => `- ${a}`).join("\n")
      : "- Inspect declared sources and prepare verified summaries/drafts.";

  const approval =
    r.approvalActions.length > 0
      ? r.approvalActions.map((a) => `- ${a}`).join("\n")
      : "- Any external message, permission change, publish, or irreversible action.";

  const prohibited =
    r.prohibitedActions.length > 0
      ? r.prohibitedActions.map((a) => `- ${a}`).join("\n")
      : "- Never act outside declared sources or bypass human approval when confidence is below ~100%.";

  return [
    "---",
    `name: ${skillName}`,
    `description: "${desc}"`,
    "---",
    "",
    `# ${title}`,
    "",
    "> Generated with **ROCKETS Studio** (Phase 3 Universal `SKILL.md` preview — compatible with Antigravity, Claude Code, Codex, and OpenClaw).",
    "",
    "## 1. Mission & Ownership (R)",
    title,
    "",
    "## 2. Operations & Autonomy Boundaries (O)",
    composeOperationsText(r) || "_Define operations and scope._",
    "",
    "### Authorized Sources",
    r.sources.length > 0
      ? r.sources.map((s) => `- ${s}`).join("\n")
      : "- _(List exact tools, channels, repositories, or folders)_",
    "",
    "### Allowed Autonomously",
    autonomous,
    "",
    "### Requires Human Approval",
    approval,
    "",
    "### Hard Prohibitions",
    prohibited,
    "",
    "## 3. Cadence & Triggers (C)",
    `- **Schedule / Triggers:** ${composeCadenceText(r) || "_Define cadence and trigger events._"}`,
    `- **Time Zone:** \`${r.timezone || "UTC"}\``,
    "",
    "## 4. Quality Bar & Self-Verification (K)",
    r.keyResult.trim() || "_Define objective acceptance criteria._",
    "",
    "### Verification Checklist (Run Before Every Notification)",
    r.verificationMethod.trim()
      ? `- [ ] ${r.verificationMethod.trim()}`
      : "- [ ] Every finding cites an exact source link, owner, and next action.",
    "- [ ] No prohibited or unapproved side effects were executed.",
    "- [ ] Confirmed whether this run actually warrants interrupting the user.",
    "",
    "## 5. Engagement & Escalation Routing (E)",
    "| Severity | Channel | Behavior |",
    "| :--- | :--- | :--- |",
    `| Routine | ${r.routineChannel.trim() || "Main thread"} | ${composeEngagementText(r) || "Send concise summary with links."} |`,
    `| Urgent / Emergency | ${r.urgentChannel.trim() || "None"} | Interrupt only for true emergencies defined in scope. |`,
    `| Quiet / All Clear | *(Silent)* | ${r.stayQuietWhen.trim() || "Stay silent when nothing new requires attention."} |`,
    "",
    "## 6. Term & Lifecycle Governance (T · S)",
    `- **Term:** ${composeTermText(r) || "Ongoing"}`,
    `- **Lifecycle State:** \`${r.status}\``,
    `- **Check Link:** ${r.checkLink.trim() || "_Unassigned (attach after first verified run)_"}`,
    `- **Last Verified Run:** ${r.lastVerifiedRun.trim() || "_Pending real test run — do not mark Active until verified_"}`,
    "",
    "### Lifecycle Commands",
    "- **Test Pass:** Run once against live sources, present evidence, and wait for human sign-off before activating.",
    "- **Refine:** Convert every human correction into a permanent bullet under Section 4.",
    "- **Pause:** Stop the underlying trigger/schedule while preserving this skill intact.",
  ].join("\n");
}
