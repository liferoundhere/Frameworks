"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  Braces,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  FileCode2,
  Save,
  Sparkles,
  Table2,
  Terminal,
  Wand2,
  type LucideIcon,
} from "lucide-react";
import {
  compileCanonicalJson,
  compileHandoffPrompt,
  compileLifecyclePrompts,
  compileSheetsTsv,
  compileSkillMarkdown,
  slugifySkillName,
} from "@/lib/rockets/compiler";
import type {
  LifecyclePromptContext,
  LifecyclePromptId,
  LintReport,
  OutputTab,
  RocketsLetter,
  RocketsResponsibility,
  TargetPlatform,
} from "@/lib/rockets/types";

interface OutputPanelProps {
  responsibility: RocketsResponsibility;
  lintReport: LintReport;
  isSavedInRoster: boolean;
  onJumpToLetter: (letter: RocketsLetter) => void;
  onSaveToRoster: () => void;
}

const OUTPUT_TABS: {
  id: OutputTab;
  label: string;
  icon: LucideIcon;
  badge?: string;
}[] = [
  { id: "handoff", label: "Handoff Prompt", icon: Terminal },
  { id: "lifecycle", label: "Lifecycle (7)", icon: Wand2 },
  { id: "tsv", label: "Sheets TSV", icon: Table2 },
  { id: "json", label: "JSON", icon: Braces },
  { id: "skill", label: "SKILL.md", icon: FileCode2, badge: "P3" },
];

const PLATFORMS: { id: TargetPlatform; label: string }[] = [
  { id: "universal", label: "Universal Agent" },
  { id: "chatgpt_dots", label: "ChatGPT Dots" },
  { id: "coding_agent", label: "Coding / Codex" },
];

export function OutputPanel({
  responsibility,
  lintReport,
  isSavedInRoster,
  onJumpToLetter,
  onSaveToRoster,
}: OutputPanelProps) {
  const [activeTab, setActiveTab] = useState<OutputTab>("handoff");
  const [platform, setPlatform] = useState<TargetPlatform>("universal");
  const [showAllChecks, setShowAllChecks] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selectedLifecycleId, setSelectedLifecycleId] =
    useState<LifecyclePromptId>("handoff_test");

  const [lifecycleCtx, setLifecycleCtx] = useState<LifecyclePromptContext>({
    sheetLink: "",
    itemNumber: "1",
    existingRowName: "Keep my editor unblocked",
    machineName: "MacBook",
    resultAssessment: "off because...",
    ruleChange: "verify every link in incognito before alerting",
  });

  const lifecyclePrompts = useMemo(
    () => compileLifecyclePrompts(responsibility, lifecycleCtx),
    [responsibility, lifecycleCtx],
  );

  const selectedLifecycle =
    lifecyclePrompts.find((p) => p.id === selectedLifecycleId) ??
    lifecyclePrompts[0];

  const compiledOutput = useMemo(() => {
    switch (activeTab) {
      case "handoff":
        return compileHandoffPrompt(responsibility, platform);
      case "lifecycle":
        return selectedLifecycle.prompt;
      case "tsv":
        return compileSheetsTsv(responsibility);
      case "json":
        return compileCanonicalJson(responsibility);
      case "skill":
        return compileSkillMarkdown(responsibility);
    }
  }, [activeTab, platform, responsibility, selectedLifecycle]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(compiledOutput);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  }

  function handleDownload() {
    const slug = slugifySkillName(responsibility.responsibility);
    const metaByTab: Record<OutputTab, { filename: string; mime: string }> = {
      handoff: {
        filename: `${slug}-rockets-prompt.md`,
        mime: "text/markdown;charset=utf-8",
      },
      lifecycle: {
        filename: `${slug}-${selectedLifecycle.id}.txt`,
        mime: "text/plain;charset=utf-8",
      },
      tsv: {
        filename: `${slug}-rockets-row.tsv`,
        mime: "text/tab-separated-values;charset=utf-8",
      },
      json: {
        filename: `${slug}-rockets.json`,
        mime: "application/json;charset=utf-8",
      },
      skill: {
        filename: "SKILL.md",
        mime: "text/markdown;charset=utf-8",
      },
    };

    const { filename, mime } = metaByTab[activeTab];
    const blob = new Blob([compiledOutput], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  const failingChecks = lintReport.checks.filter((c) => c.severity !== "pass");
  const visibleChecks = showAllChecks
    ? lintReport.checks
    : failingChecks.length > 0
      ? failingChecks
      : lintReport.checks.slice(0, 3);

  const scoreBarColor =
    lintReport.grade === "Launch Ready"
      ? "bg-emerald-500"
      : lintReport.grade === "Needs Guardrails"
        ? "bg-amber-500"
        : "bg-rose-500";

  const gradeBadgeStyle =
    lintReport.grade === "Launch Ready"
      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
      : lintReport.grade === "Needs Guardrails"
        ? "border-amber-200 bg-amber-50 text-amber-800"
        : "border-rose-200 bg-rose-50 text-rose-800";

  return (
    <aside className="space-y-4 lg:sticky lg:top-20">
      {/* Live Guardrail Linter Card */}
      <div className="rounded-2xl border border-[#e4dfd4] bg-white p-4 shadow-2xs sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#7b766c]">
              ROCKETS Guardrail Linter
            </p>
            <div className="mt-0.5 flex items-baseline gap-2">
              <span className="font-display text-2xl font-bold text-[#141619]">
                {lintReport.score}
                <span className="text-sm font-medium text-[#8a8478]">/100</span>
              </span>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${gradeBadgeStyle}`}
              >
                {lintReport.grade}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onSaveToRoster}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#ea580c] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#c2410c]"
          >
            <Save className="h-3.5 w-3.5" />
            <span>{isSavedInRoster ? "Update Roster" : "Save to Roster"}</span>
          </button>
        </div>

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#f1eee7]">
          <div
            className={`h-full rounded-full transition-all duration-300 ${scoreBarColor}`}
            style={{ width: `${lintReport.score}%` }}
          />
        </div>

        <div className="mt-3 space-y-1.5">
          {visibleChecks.map((check) => (
            <button
              key={check.id}
              type="button"
              onClick={() => onJumpToLetter(check.letter)}
              className="flex w-full items-start gap-2 rounded-lg px-2 py-1.5 text-left text-xs transition hover:bg-[#f7f5f0]"
            >
              {check.severity === "pass" ? (
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
              ) : check.severity === "warning" ? (
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />
              )}
              <span className="font-mono text-[11px] font-bold text-[#5a606b]">
                {check.letter}
              </span>
              <span className="flex-1 text-[#141619]">
                <span className="font-semibold">{check.label}</span>
                {check.severity !== "pass" && (
                  <span className="block text-[11px] text-[#5a606b]">
                    {check.detail}
                  </span>
                )}
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowAllChecks((v) => !v)}
          className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#5a606b] transition hover:text-[#141619]"
        >
          {showAllChecks ? (
            <>
              <ChevronUp className="h-3.5 w-3.5" />
              Collapse check list
            </>
          ) : (
            <>
              <ChevronDown className="h-3.5 w-3.5" />
              Show all {lintReport.checks.length} guardrail checks
            </>
          )}
        </button>
      </div>

      {/* Compiled Output Console */}
      <div className="overflow-hidden rounded-2xl border border-[#272e3a] bg-[#0e1116] text-slate-100 shadow-lg">
        {/* Output Mode Tabs */}
        <div className="flex items-center justify-between gap-2 border-b border-[#272e3a] bg-[#161b22] px-3 py-2">
          <div className="flex items-center gap-1 overflow-x-auto">
            {OUTPUT_TABS.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                    isSelected
                      ? "bg-[#ea580c] text-white"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span
                      className={`rounded px-1 py-0.5 font-mono text-[9px] uppercase ${
                        isSelected
                          ? "bg-black/25 text-white"
                          : "bg-orange-500/20 text-orange-300"
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Context sub-toolbar per tab */}
        {activeTab === "handoff" && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#272e3a] bg-[#12161d] px-3.5 py-2">
            <span className="font-mono text-[11px] text-slate-400">
              Target Agent:
            </span>
            <div className="flex flex-wrap gap-1">
              {PLATFORMS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPlatform(p.id)}
                  className={`rounded-md px-2 py-1 text-[11px] font-medium transition ${
                    platform === p.id
                      ? "bg-white text-[#141619]"
                      : "bg-white/5 text-slate-300 hover:bg-white/15"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === "lifecycle" && (
          <div className="space-y-2.5 border-b border-[#272e3a] bg-[#12161d] p-3.5">
            <div className="flex flex-wrap gap-1">
              {lifecyclePrompts.map((lp) => (
                <button
                  key={lp.id}
                  type="button"
                  onClick={() => setSelectedLifecycleId(lp.id)}
                  className={`rounded-md px-2 py-1 text-[11px] font-medium transition ${
                    selectedLifecycle.id === lp.id
                      ? "bg-white text-[#141619]"
                      : "bg-white/5 text-slate-300 hover:bg-white/15"
                  }`}
                >
                  {lp.stepNumber}. {lp.title}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-400">
              <strong className="text-slate-200">When:</strong>{" "}
              {selectedLifecycle.whenToUse} — {selectedLifecycle.tip}
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <input
                type="text"
                value={lifecycleCtx.sheetLink}
                onChange={(e) =>
                  setLifecycleCtx((prev) => ({
                    ...prev,
                    sheetLink: e.target.value,
                  }))
                }
                placeholder="Your ROCKETS Google Sheet URL (optional)"
                className="rounded-md border border-[#2d3544] bg-[#0e1116] px-2.5 py-1 text-xs text-slate-100 placeholder:text-slate-500 focus:border-orange-500 focus:outline-none"
              />
              <input
                type="text"
                value={lifecycleCtx.machineName}
                onChange={(e) =>
                  setLifecycleCtx((prev) => ({
                    ...prev,
                    machineName: e.target.value,
                  }))
                }
                placeholder="Machine name (e.g., MacBook)"
                className="rounded-md border border-[#2d3544] bg-[#0e1116] px-2.5 py-1 text-xs text-slate-100 placeholder:text-slate-500 focus:border-orange-500 focus:outline-none"
              />
            </div>
          </div>
        )}

        {activeTab === "tsv" && (
          <div className="border-b border-[#272e3a] bg-[#12161d] px-3.5 py-2 text-[11px] text-slate-300">
            Tab-separated 7-column row (<code className="text-orange-300">A–G</code>). Click{" "}
            <strong>Copy</strong>, select cell <code className="text-orange-300">A3</code> in the
            official ROCKETS Google Sheet, and paste directly.
          </div>
        )}

        {activeTab === "skill" && (
          <div className="flex items-center justify-between gap-2 border-b border-[#272e3a] bg-[#12161d] px-3.5 py-2 text-[11px] text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-orange-400" />
              <span>
                <strong>Phase 3 Preview:</strong> Universal{" "}
                <code className="text-orange-300">SKILL.md</code> for Antigravity,
                Claude Code, Codex &amp; OpenClaw.
              </span>
            </span>
          </div>
        )}

        {/* Code / Prompt Body */}
        <div className="console-scroll max-h-[460px] overflow-auto p-4">
          <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-slate-200">
            {compiledOutput}
          </pre>
        </div>

        {/* Bottom Action Bar */}
        <div className="flex items-center justify-between gap-2 border-t border-[#272e3a] bg-[#161b22] px-3.5 py-2.5">
          <span className="font-mono text-[11px] text-slate-400">
            {compiledOutput.length.toLocaleString()} chars
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#323a49] bg-[#0e1116] px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-slate-400 hover:text-white"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download</span>
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#ea580c] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#c2410c]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Output</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
