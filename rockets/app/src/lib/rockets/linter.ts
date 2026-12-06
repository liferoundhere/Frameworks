import type {
  LintCheck,
  LintReport,
  LintSeverity,
  RocketsLetter,
  RocketsResponsibility,
} from "./types.ts";

const BOUNDARY_PATTERN =
  /\b(never|don't|do not|approval|approve|ask|confirm|read-only|draft|no code changes|no outreach|cancels nothing|no approval needed|without instruction|without asking)\b/i;

const TIMEZONE_PATTERN =
  /\b(America\/[A-Za-z_]+|Europe\/[A-Za-z_]+|Asia\/[A-Za-z_]+|Australia\/[A-Za-z_]+|Pacific\/[A-Za-z_]+|UTC|GMT|ET|EST|EDT|CT|CST|CDT|MT|MST|MDT|PT|PST|PDT)\b/;

const VERIFICATION_PATTERN =
  /\b(link|source|confirm|verify|check|test|compare|incognito|within|zero|every|match|passing|clear|evidence|reference|log|logged)\b/i;

const SILENCE_PATTERN =
  /\b(quiet|silent|stay quiet|stays quiet|only when|only for|nothing new|do nothing|fewer than|no new|otherwise update quietly|unless|when everything is clear)\b/i;

const EMERGENCY_CHANNEL_PATTERN = /\b(text|sms|phone|call|pager)\b/i;

function severityRank(s: LintSeverity): number {
  if (s === "error") return 2;
  if (s === "warning") return 1;
  return 0;
}

export function lintResponsibility(r: RocketsResponsibility): LintReport {
  const checks: LintCheck[] = [];

  // 1. R — Concrete Responsibility & Outcome
  const respText = r.responsibility.trim();
  if (respText.length === 0) {
    checks.push({
      id: "r-defined",
      letter: "R",
      label: "Responsibility defined",
      severity: "error",
      detail: "Name the job and desired outcome the agent should own.",
      suggestion: 'Example: "Keep my video editor unblocked."',
    });
  } else if (respText.split(/\s+/).length < 3) {
    checks.push({
      id: "r-defined",
      letter: "R",
      label: "Responsibility defined",
      severity: "warning",
      detail: "This job title is very short — clarify the outcome you want.",
      suggestion: "State both the recurring area and the target state.",
    });
  } else {
    checks.push({
      id: "r-defined",
      letter: "R",
      label: "Responsibility defined",
      severity: "pass",
      detail: "Clear recurring ownership statement.",
    });
  }

  // 2. O — Sources & Tools Named
  const hasSources =
    r.sources.length > 0 || r.operationsSummary.trim().length >= 20;
  if (!hasSources) {
    checks.push({
      id: "o-sources",
      letter: "O",
      label: "Data sources & tools named",
      severity: "error",
      detail: "Tell the agent exactly where to look (tools, channels, repos, folders).",
      suggestion: "Add sources like Slack, Gmail, Notion, GitHub, or Google Calendar.",
    });
  } else {
    checks.push({
      id: "o-sources",
      letter: "O",
      label: "Data sources & tools named",
      severity: "pass",
      detail:
        r.sources.length > 0
          ? `${r.sources.length} source(s) explicitly scoped.`
          : "Sources described in operations summary.",
    });
  }

  // 3. O — Autonomy & Approval Guardrail
  const hasBoundary =
    r.approvalActions.length > 0 ||
    r.prohibitedActions.length > 0 ||
    BOUNDARY_PATTERN.test(r.operationsSummary);
  if (!hasBoundary) {
    checks.push({
      id: "o-guardrails",
      letter: "O",
      label: "Approval gate & prohibitions set",
      severity: "warning",
      detail:
        "No explicit approval gate or 'never do' rule found. If it can't be right ~100% of the time, require approval.",
      suggestion:
        'Add an approval boundary (e.g., "Draft replies only; never send without approval").',
    });
  } else {
    checks.push({
      id: "o-guardrails",
      letter: "O",
      label: "Approval gate & prohibitions set",
      severity: "pass",
      detail: "Clear separation between autonomous actions and human-gated limits.",
    });
  }

  // 4. C — Cadence or Trigger Defined
  const cadenceText = r.cadenceSummary.trim();
  if (cadenceText.length === 0) {
    checks.push({
      id: "c-schedule",
      letter: "C",
      label: "Schedule or event trigger set",
      severity: "error",
      detail: "Specify when or on what event the agent should run.",
      suggestion: 'Example: "Every 30 minutes" or "Daily 9 AM + on new GitHub issue".',
    });
  } else {
    checks.push({
      id: "c-schedule",
      letter: "C",
      label: "Schedule or event trigger set",
      severity: "pass",
      detail: "Trigger / cadence specified.",
    });
  }

  // 5. C — Explicit Time Zone
  const hasTimezone =
    r.timezone.trim().length > 0 || TIMEZONE_PATTERN.test(cadenceText);
  if (!hasTimezone) {
    checks.push({
      id: "c-timezone",
      letter: "C",
      label: "Explicit time zone included",
      severity: "warning",
      detail:
        "Schedules drift without an explicit time zone (e.g., America/New_York or UTC).",
      suggestion: "Select an IANA time zone in Cadence & Triggers.",
    });
  } else {
    checks.push({
      id: "c-timezone",
      letter: "C",
      label: "Explicit time zone included",
      severity: "pass",
      detail: `Time zone pinned (${r.timezone.trim() || "in schedule"}).`,
    });
  }

  // 6. K — Key Result & Self-Verification
  const krCombined = `${r.keyResult} ${r.verificationMethod}`.trim();
  if (r.keyResult.trim().length === 0) {
    checks.push({
      id: "k-criteria",
      letter: "K",
      label: "Success criteria & self-check",
      severity: "error",
      detail: "Define what good looks like and how the agent checks its own work.",
      suggestion:
        "Require source links, baseline comparison, or concrete pass/fail checks.",
    });
  } else if (!VERIFICATION_PATTERN.test(krCombined)) {
    checks.push({
      id: "k-criteria",
      letter: "K",
      label: "Success criteria & self-check",
      severity: "warning",
      detail:
        "Key result is present, but consider adding an explicit self-verification step.",
      suggestion:
        'Add how it checks its output (e.g., "every item includes a tested source link").',
    });
  } else {
    checks.push({
      id: "k-criteria",
      letter: "K",
      label: "Success criteria & self-check",
      severity: "pass",
      detail: "Verifiable quality bar and self-check criteria defined.",
    });
  }

  // 7. E — Notification Channel & Emergency Discipline
  const engagementCombined =
    `${r.engagementSummary} ${r.routineChannel} ${r.urgentChannel}`.trim();
  if (engagementCombined.length === 0) {
    checks.push({
      id: "e-channel",
      letter: "E",
      label: "Notification routing & text discipline",
      severity: "error",
      detail: "Specify where the agent should reach you (main thread, Slack, SMS).",
      suggestion: "Route routine updates to the main thread; save text for emergencies.",
    });
  } else if (
    EMERGENCY_CHANNEL_PATTERN.test(r.routineChannel) &&
    !r.routineChannel.toLowerCase().includes("emergenc")
  ) {
    checks.push({
      id: "e-channel",
      letter: "E",
      label: "Notification routing & text discipline",
      severity: "warning",
      detail:
        "SMS/Text is set as your routine channel. Riley's rule: reserve text strictly for emergencies.",
      suggestion:
        "Move routine updates to Main agent thread or Slack, and keep SMS for Urgent only.",
    });
  } else {
    checks.push({
      id: "e-channel",
      letter: "E",
      label: "Notification routing & text discipline",
      severity: "pass",
      detail: "Channels routed cleanly without over-using urgent interrupts.",
    });
  }

  // 8. E — Quiet / Silence Condition
  const hasSilenceRule =
    r.stayQuietWhen.trim().length > 0 || SILENCE_PATTERN.test(r.engagementSummary);
  if (!hasSilenceRule) {
    checks.push({
      id: "e-quiet",
      letter: "E",
      label: "Explicit silence condition",
      severity: "warning",
      detail:
        "No 'stay quiet' condition found. Most runs should do nothing — a quiet check is a working check.",
      suggestion: 'Add e.g. "Stay quiet when nothing new happened."',
    });
  } else {
    checks.push({
      id: "e-quiet",
      letter: "E",
      label: "Explicit silence condition",
      severity: "pass",
      detail: "Explicit quiet-mode behavior prevents alert fatigue.",
    });
  }

  // 9. T — Term & Review Horizon
  if (r.term.trim().length === 0) {
    checks.push({
      id: "t-term",
      letter: "T",
      label: "Term & review cadence",
      severity: "error",
      detail: "Define whether this job is Ongoing, fixed-date, or milestone-bounded.",
      suggestion: 'Example: "Ongoing, review every Friday until in a rhythm".',
    });
  } else {
    checks.push({
      id: "t-term",
      letter: "T",
      label: "Term & review cadence",
      severity: "pass",
      detail: r.reviewCadence.trim()
        ? `${r.term.trim()} · Review: ${r.reviewCadence.trim()}.`
        : `${r.term.trim()}.`,
    });
  }

  // 10. S — Verified Before Active
  if (r.status === "Active" && r.lastVerifiedRun.trim().length === 0) {
    checks.push({
      id: "s-verified",
      letter: "S",
      label: "Verified run before Active",
      severity: "error",
      detail:
        "Status is Active without a recorded verified run. Only mark Active after inspecting a real test run.",
      suggestion:
        "Switch to Proposed until tested, or log the verified run date/result.",
    });
  } else if (r.status === "Active" && r.checkLink.trim().length === 0) {
    checks.push({
      id: "s-verified",
      letter: "S",
      label: "Verified run before Active",
      severity: "warning",
      detail:
        "Status is Active with a verified run, but adding the live check link makes auditing easier.",
      suggestion: "Paste the check/automation URL or schedule ID.",
    });
  } else {
    checks.push({
      id: "s-verified",
      letter: "S",
      label: "Verified run before Active",
      severity: "pass",
      detail:
        r.status === "Proposed"
          ? "Starting in Proposed — ready to hand off for a first real test run."
          : `Status "${r.status}" properly tracked.`,
    });
  }

  // Compute score (each check worth 10 pts: pass=10, warning=5, error=0)
  const rawPoints = checks.reduce((sum, c) => {
    if (c.severity === "pass") return sum + 10;
    if (c.severity === "warning") return sum + 5;
    return sum;
  }, 0);
  const score = Math.round((rawPoints / (checks.length * 10)) * 100);

  const hasErrors = checks.some((c) => c.severity === "error");
  const grade: LintReport["grade"] =
    !hasErrors && score >= 85
      ? "Launch Ready"
      : score >= 55
        ? "Needs Guardrails"
        : "Draft";

  const letterStatus: Record<RocketsLetter, LintSeverity> = {
    R: "pass",
    O: "pass",
    C: "pass",
    K: "pass",
    E: "pass",
    T: "pass",
    S: "pass",
  };

  for (const check of checks) {
    if (severityRank(check.severity) > severityRank(letterStatus[check.letter])) {
      letterStatus[check.letter] = check.severity;
    }
  }

  return { score, grade, checks, letterStatus };
}
