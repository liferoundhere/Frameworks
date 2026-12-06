"use client";

import type { ReactNode } from "react";
import { AlertCircle, AlertTriangle, CheckCircle2 } from "lucide-react";
import {
  COMMON_PROHIBITIONS,
  COMMON_SOURCES,
  COMMON_TIMEZONES,
  ROCKETS_META,
  STATUS_OPTIONS,
} from "@/lib/rockets/presets";
import type {
  LintCheck,
  RocketsLetter,
  RocketsResponsibility,
  TermType,
} from "@/lib/rockets/types";
import { TagListInput } from "./TagListInput";

interface ResponsibilityFormProps {
  value: RocketsResponsibility;
  checks: LintCheck[];
  activeLetter: RocketsLetter;
  onFocusLetter: (letter: RocketsLetter) => void;
  onChange: (patch: Partial<RocketsResponsibility>) => void;
}

const TERM_TYPES: { id: TermType; label: string }[] = [
  { id: "ongoing", label: "Ongoing" },
  { id: "fixed_date", label: "Fixed Date" },
  { id: "fixed_duration", label: "Fixed Duration" },
  { id: "milestone", label: "Milestone" },
];

const QUICK_CADENCES = [
  "Every 30 minutes, including overnight.",
  "Every 2 hours on weekdays.",
  "Daily at 8 AM.",
  "Weekdays at 9 AM.",
  "Mondays at 8 AM.",
  "On every new event/upload, plus daily check.",
];

const QUICK_QUIET_RULES = [
  "Stay quiet when everything is clear.",
  "Stay quiet when nothing new came in.",
  "Silent when all checks pass with zero issues.",
];

interface FieldCardProps {
  letter: RocketsLetter;
  active: boolean;
  checks: LintCheck[];
  onFocus: () => void;
  children: ReactNode;
}

function FieldCard({
  letter,
  active,
  checks,
  onFocus,
  children,
}: FieldCardProps) {
  const meta = ROCKETS_META.find((m) => m.letter === letter)!;
  const issues = checks.filter(
    (c) => c.letter === letter && c.severity !== "pass",
  );

  return (
    <section
      id={`rockets-section-${letter}`}
      onClick={onFocus}
      onFocusCapture={onFocus}
      className={`scroll-mt-24 rounded-2xl border bg-white p-5 transition sm:p-6 ${
        active
          ? "border-[#141619] shadow-sm"
          : "border-[#e4dfd4] hover:border-[#cfc8ba]"
      }`}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#141619] font-display text-base font-bold text-[#ea580c]">
            {letter}
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-[#141619]">
              {meta.name}
            </h2>
            <p className="text-xs text-[#5a606b]">{meta.question}</p>
          </div>
        </div>
        {issues.length === 0 ? (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
            <CheckCircle2 className="h-3 w-3" />
            Ready
          </span>
        ) : (
          <span
            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
              issues.some((i) => i.severity === "error")
                ? "bg-rose-50 text-rose-700"
                : "bg-amber-50 text-amber-800"
            }`}
          >
            {issues.some((i) => i.severity === "error") ? (
              <AlertCircle className="h-3 w-3" />
            ) : (
              <AlertTriangle className="h-3 w-3" />
            )}
            {issues.length} {issues.length === 1 ? "flag" : "flags"}
          </span>
        )}
      </div>

      <div className="space-y-4">{children}</div>

      {issues.length > 0 && (
        <div className="mt-4 space-y-1.5">
          {issues.map((issue) => (
            <div
              key={issue.id}
              className={`flex items-start gap-2 rounded-xl border px-3 py-2 text-xs ${
                issue.severity === "error"
                  ? "border-rose-200 bg-rose-50/80 text-rose-900"
                  : "border-amber-200 bg-amber-50/80 text-amber-900"
              }`}
            >
              {issue.severity === "error" ? (
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />
              ) : (
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
              )}
              <div>
                <p className="font-semibold">{issue.detail}</p>
                {issue.suggestion && (
                  <p className="mt-0.5 opacity-85">{issue.suggestion}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="mt-4 border-t border-[#f1eee7] pt-3 text-[11px] text-[#7b766c]">
        <span className="font-semibold text-[#5a606b]">Rule of thumb:</span>{" "}
        {meta.ruleOfThumb}
      </p>
    </section>
  );
}

export function ResponsibilityForm({
  value,
  checks,
  activeLetter,
  onFocusLetter,
  onChange,
}: ResponsibilityFormProps) {
  return (
    <div className="space-y-5">
      {/* R — Responsibility */}
      <FieldCard
        letter="R"
        active={activeLetter === "R"}
        checks={checks}
        onFocus={() => onFocusLetter("R")}
      >
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5a606b]">
            Job & Outcome Statement
          </label>
          <input
            type="text"
            value={value.responsibility}
            onChange={(e) => onChange({ responsibility: e.target.value })}
            placeholder="e.g., Keep my video editor unblocked"
            className="w-full rounded-xl border border-[#dcd6c9] bg-[#fcfbf9] px-3.5 py-2.5 text-sm font-medium text-[#141619] placeholder:text-[#989388] focus:border-[#ea580c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/15"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#5a606b]">
              Category
            </label>
            <input
              type="text"
              value={value.category}
              onChange={(e) => onChange({ category: e.target.value })}
              placeholder="e.g., Operations, Engineering, Personal"
              className="w-full rounded-lg border border-[#dcd6c9] bg-white px-3 py-1.5 text-sm text-[#141619] focus:border-[#ea580c] focus:outline-none focus:ring-2 focus:ring-orange-500/15"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#5a606b]">
              Owner / Role
            </label>
            <input
              type="text"
              value={value.role}
              onChange={(e) => onChange({ role: e.target.value })}
              placeholder="e.g., Founder, Creator, Engineer"
              className="w-full rounded-lg border border-[#dcd6c9] bg-white px-3 py-1.5 text-sm text-[#141619] focus:border-[#ea580c] focus:outline-none focus:ring-2 focus:ring-orange-500/15"
            />
          </div>
        </div>
      </FieldCard>

      {/* O — Operations & Scope */}
      <FieldCard
        letter="O"
        active={activeLetter === "O"}
        checks={checks}
        onFocus={() => onFocusLetter("O")}
      >
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5a606b]">
            Operations & Scope Instructions
          </label>
          <textarea
            rows={4}
            value={value.operationsSummary}
            onChange={(e) => onChange({ operationsSummary: e.target.value })}
            placeholder="Describe where the agent looks, what it can handle independently, and what requires approval or is strictly off-limits..."
            className="w-full rounded-xl border border-[#dcd6c9] bg-[#fcfbf9] px-3.5 py-2.5 text-sm leading-relaxed text-[#141619] placeholder:text-[#989388] focus:border-[#ea580c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/15"
          />
        </div>

        <TagListInput
          label="Sources & Tools to Inspect"
          placeholder="Add a tool, channel, repo, or folder (Enter)"
          items={value.sources}
          onChange={(sources) => onChange({ sources })}
          suggestions={COMMON_SOURCES}
          tone="neutral"
        />

        <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#eeeae0] bg-[#faf9f6] p-3.5">
          <TagListInput
            label="Allowed Autonomously (Safe & High-Confidence)"
            placeholder="e.g., Draft replies, test links in incognito, update tracker"
            items={value.autonomousActions}
            onChange={(autonomousActions) => onChange({ autonomousActions })}
            tone="emerald"
          />
          <TagListInput
            label="Requires Human Approval First"
            placeholder="e.g., Send client email, publish post, merge PR"
            items={value.approvalActions}
            onChange={(approvalActions) => onChange({ approvalActions })}
            tone="amber"
          />
          <TagListInput
            label="Hard Prohibitions (Never Do)"
            placeholder="e.g., Never change permissions without instruction"
            items={value.prohibitedActions}
            onChange={(prohibitedActions) => onChange({ prohibitedActions })}
            suggestions={COMMON_PROHIBITIONS}
            tone="rose"
          />
        </div>
      </FieldCard>

      {/* C — Cadence & Triggers */}
      <FieldCard
        letter="C"
        active={activeLetter === "C"}
        checks={checks}
        onFocus={() => onFocusLetter("C")}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5a606b]">
              Schedule & Event Triggers
            </label>
            <input
              type="text"
              value={value.cadenceSummary}
              onChange={(e) => onChange({ cadenceSummary: e.target.value })}
              placeholder="e.g., Every 30 minutes, including overnight"
              className="w-full rounded-xl border border-[#dcd6c9] bg-[#fcfbf9] px-3.5 py-2 text-sm text-[#141619] placeholder:text-[#989388] focus:border-[#ea580c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/15"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5a606b]">
              Time Zone (IANA)
            </label>
            <select
              value={
                COMMON_TIMEZONES.includes(value.timezone)
                  ? value.timezone
                  : "__custom__"
              }
              onChange={(e) => {
                if (e.target.value !== "__custom__") {
                  onChange({ timezone: e.target.value });
                }
              }}
              className="w-full rounded-xl border border-[#dcd6c9] bg-white px-3 py-2 font-mono text-xs text-[#141619] focus:border-[#ea580c] focus:outline-none focus:ring-2 focus:ring-orange-500/15"
            >
              {COMMON_TIMEZONES.map((tz) => (
                <option key={tz} value={tz}>
                  {tz}
                </option>
              ))}
              {!COMMON_TIMEZONES.includes(value.timezone) && (
                <option value="__custom__">{value.timezone || "Unset"}</option>
              )}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] text-[#8a8478]">Presets:</span>
          {QUICK_CADENCES.map((cadence) => (
            <button
              key={cadence}
              type="button"
              onClick={() => onChange({ cadenceSummary: cadence })}
              className="rounded-md border border-dashed border-[#d4cec1] px-2 py-0.5 text-[11px] text-[#5a606b] transition hover:border-[#ea580c] hover:bg-orange-50/50 hover:text-[#141619]"
            >
              {cadence}
            </button>
          ))}
        </div>
      </FieldCard>

      {/* K — Key Result */}
      <FieldCard
        letter="K"
        active={activeLetter === "K"}
        checks={checks}
        onFocus={() => onFocusLetter("K")}
      >
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5a606b]">
            Definition of Good Work & Stop Conditions
          </label>
          <textarea
            rows={3}
            value={value.keyResult}
            onChange={(e) => onChange({ keyResult: e.target.value })}
            placeholder="e.g., Each blocker has a clear action, an owner, and a source link. Reminders stop only when confirmed resolved."
            className="w-full rounded-xl border border-[#dcd6c9] bg-[#fcfbf9] px-3.5 py-2.5 text-sm leading-relaxed text-[#141619] placeholder:text-[#989388] focus:border-[#ea580c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/15"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5a606b]">
            Self-Verification Check (Before Reporting)
          </label>
          <input
            type="text"
            value={value.verificationMethod}
            onChange={(e) => onChange({ verificationMethod: e.target.value })}
            placeholder="e.g., Open each shared link in an incognito browser session to confirm access."
            className="w-full rounded-xl border border-[#dcd6c9] bg-white px-3.5 py-2 text-sm text-[#141619] placeholder:text-[#989388] focus:border-[#ea580c] focus:outline-none focus:ring-2 focus:ring-orange-500/15"
          />
        </div>
      </FieldCard>

      {/* E — Engagement */}
      <FieldCard
        letter="E"
        active={activeLetter === "E"}
        checks={checks}
        onFocus={() => onFocusLetter("E")}
      >
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5a606b]">
            Notification Policy
          </label>
          <textarea
            rows={2}
            value={value.engagementSummary}
            onChange={(e) => onChange({ engagementSummary: e.target.value })}
            placeholder="e.g., Urgent alert in main thread + text with the missing item, action, and link. Stay quiet when all clear."
            className="w-full rounded-xl border border-[#dcd6c9] bg-[#fcfbf9] px-3.5 py-2 text-sm leading-relaxed text-[#141619] placeholder:text-[#989388] focus:border-[#ea580c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/15"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#5a606b]">
              Routine Channel
            </label>
            <input
              type="text"
              value={value.routineChannel}
              onChange={(e) => onChange({ routineChannel: e.target.value })}
              placeholder="e.g., Main agent thread, Slack #ops"
              className="w-full rounded-lg border border-[#dcd6c9] bg-white px-3 py-1.5 text-sm text-[#141619] focus:border-[#ea580c] focus:outline-none focus:ring-2 focus:ring-orange-500/15"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#5a606b]">
              Urgent Channel (Emergencies Only)
            </label>
            <input
              type="text"
              value={value.urgentChannel}
              onChange={(e) => onChange({ urgentChannel: e.target.value })}
              placeholder="e.g., SMS / Text (emergencies only) or None"
              className="w-full rounded-lg border border-[#dcd6c9] bg-white px-3 py-1.5 text-sm text-[#141619] focus:border-[#ea580c] focus:outline-none focus:ring-2 focus:ring-orange-500/15"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#5a606b]">
            Stay Quiet When
          </label>
          <input
            type="text"
            value={value.stayQuietWhen}
            onChange={(e) => onChange({ stayQuietWhen: e.target.value })}
            placeholder="e.g., Everything is clear and no blockers exist."
            className="w-full rounded-lg border border-[#dcd6c9] bg-white px-3 py-1.5 text-sm text-[#141619] focus:border-[#ea580c] focus:outline-none focus:ring-2 focus:ring-orange-500/15"
          />
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {QUICK_QUIET_RULES.map((rule) => (
              <button
                key={rule}
                type="button"
                onClick={() => onChange({ stayQuietWhen: rule })}
                className="rounded-md border border-dashed border-[#d4cec1] px-2 py-0.5 text-[11px] text-[#5a606b] transition hover:border-[#ea580c] hover:bg-orange-50/50 hover:text-[#141619]"
              >
                + {rule}
              </button>
            ))}
          </div>
        </div>
      </FieldCard>

      {/* T — Term */}
      <FieldCard
        letter="T"
        active={activeLetter === "T"}
        checks={checks}
        onFocus={() => onFocusLetter("T")}
      >
        <div className="flex flex-wrap gap-1.5">
          {TERM_TYPES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() =>
                onChange({
                  termType: t.id,
                  term:
                    t.id === "ongoing" && !value.term.trim()
                      ? "Ongoing"
                      : value.term,
                })
              }
              className={`rounded-lg border px-3 py-1 text-xs font-semibold transition ${
                value.termType === t.id
                  ? "border-[#141619] bg-[#141619] text-white"
                  : "border-[#dcd6c9] bg-[#f7f5f0] text-[#5a606b] hover:border-[#141619] hover:text-[#141619]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#5a606b]">
              Lifespan / End Condition
            </label>
            <input
              type="text"
              value={value.term}
              onChange={(e) => onChange({ term: e.target.value })}
              placeholder="e.g., Ongoing, Until Jan 1, 72 hours then stop"
              className="w-full rounded-lg border border-[#dcd6c9] bg-white px-3 py-1.5 text-sm text-[#141619] focus:border-[#ea580c] focus:outline-none focus:ring-2 focus:ring-orange-500/15"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#5a606b]">
              Review Cadence
            </label>
            <input
              type="text"
              value={value.reviewCadence}
              onChange={(e) => onChange({ reviewCadence: e.target.value })}
              placeholder="e.g., Every Friday until in a rhythm"
              className="w-full rounded-lg border border-[#dcd6c9] bg-white px-3 py-1.5 text-sm text-[#141619] focus:border-[#ea580c] focus:outline-none focus:ring-2 focus:ring-orange-500/15"
            />
          </div>
        </div>
      </FieldCard>

      {/* S — Status */}
      <FieldCard
        letter="S"
        active={activeLetter === "S"}
        checks={checks}
        onFocus={() => onFocusLetter("S")}
      >
        <div className="flex flex-wrap gap-1.5">
          {STATUS_OPTIONS.map((status) => {
            const selected = value.status === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => onChange({ status })}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  selected
                    ? status === "Active"
                      ? "border-emerald-600 bg-emerald-600 text-white"
                      : status === "Blocked"
                        ? "border-rose-600 bg-rose-600 text-white"
                        : status === "Paused"
                          ? "border-amber-600 bg-amber-600 text-white"
                          : "border-[#141619] bg-[#141619] text-white"
                    : "border-[#dcd6c9] bg-[#f7f5f0] text-[#5a606b] hover:border-[#141619] hover:text-[#141619]"
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#5a606b]">
              Last Verified Run
            </label>
            <input
              type="text"
              value={value.lastVerifiedRun}
              onChange={(e) => onChange({ lastVerifiedRun: e.target.value })}
              placeholder="e.g., 2026-12-06 — Verified 2 live links"
              className="w-full rounded-lg border border-[#dcd6c9] bg-white px-3 py-1.5 text-sm text-[#141619] focus:border-[#ea580c] focus:outline-none focus:ring-2 focus:ring-orange-500/15"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#5a606b]">
              Live Check / Schedule Link
            </label>
            <input
              type="text"
              value={value.checkLink}
              onChange={(e) => onChange({ checkLink: e.target.value })}
              placeholder="URL or check ID once scheduled"
              className="w-full rounded-lg border border-[#dcd6c9] bg-white px-3 py-1.5 text-sm text-[#141619] focus:border-[#ea580c] focus:outline-none focus:ring-2 focus:ring-orange-500/15"
            />
          </div>
        </div>
      </FieldCard>
    </div>
  );
}
