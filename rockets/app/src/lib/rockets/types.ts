export type RocketsLetter = "R" | "O" | "C" | "K" | "E" | "T" | "S";

export type ResponsibilityStatus =
  | "Proposed"
  | "Active"
  | "Blocked"
  | "Paused"
  | "Done";

export type TermType = "ongoing" | "fixed_date" | "fixed_duration" | "milestone";

export type TargetPlatform = "universal" | "chatgpt_dots" | "coding_agent";

export type OutputTab = "handoff" | "lifecycle" | "tsv" | "json" | "skill";

export type LifecyclePromptId =
  | "audit"
  | "add_row"
  | "handoff_test"
  | "codex_test"
  | "refine"
  | "pause"
  | "weekly_health";

export interface RocketsResponsibility {
  id: string;
  category: string;
  role: string;
  // R — Responsibility
  responsibility: string;
  // O — Operations & Scope
  operationsSummary: string;
  sources: string[];
  autonomousActions: string[];
  approvalActions: string[];
  prohibitedActions: string[];
  // C — Cadence & Triggers
  cadenceSummary: string;
  timezone: string;
  // K — Key Result
  keyResult: string;
  verificationMethod: string;
  // E — Engagement
  engagementSummary: string;
  routineChannel: string;
  urgentChannel: string;
  stayQuietWhen: string;
  // T — Term
  term: string;
  termType: TermType;
  reviewCadence: string;
  // S — Status
  status: ResponsibilityStatus;
  checkLink: string;
  lastVerifiedRun: string;
  updatedAt: string;
}

export type LintSeverity = "pass" | "warning" | "error";

export interface LintCheck {
  id: string;
  letter: RocketsLetter;
  label: string;
  severity: LintSeverity;
  detail: string;
  suggestion?: string;
}

export interface LintReport {
  score: number;
  grade: "Launch Ready" | "Needs Guardrails" | "Draft";
  checks: LintCheck[];
  letterStatus: Record<RocketsLetter, LintSeverity>;
}

export interface LifecyclePromptContext {
  sheetLink: string;
  itemNumber: string;
  existingRowName: string;
  machineName: string;
  resultAssessment: string;
  ruleChange: string;
}

export interface CompiledLifecyclePrompt {
  id: LifecyclePromptId;
  stepNumber: number;
  title: string;
  whenToUse: string;
  tip: string;
  prompt: string;
}

export interface RocketsFieldMeta {
  letter: RocketsLetter;
  name: string;
  shortName: string;
  question: string;
  ruleOfThumb: string;
}
