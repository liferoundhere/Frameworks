"use client";

import { useRef, useState, type ChangeEvent } from "react";
import {
  Check,
  Copy,
  Download,
  Pause,
  Play,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { compileRosterTsv } from "@/lib/rockets/compiler";
import {
  ACTIVE_HARD_CAP,
  ACTIVE_SOFT_CAP,
  countActiveResponsibilities,
} from "@/lib/rockets/storage";
import type {
  ResponsibilityStatus,
  RocketsResponsibility,
} from "@/lib/rockets/types";

interface RosterDrawerProps {
  open: boolean;
  roster: RocketsResponsibility[];
  currentId: string;
  onClose: () => void;
  onLoadItem: (item: RocketsResponsibility) => void;
  onToggleStatus: (id: string, nextStatus: ResponsibilityStatus) => void;
  onDeleteItem: (id: string) => void;
  onImportRoster: (items: RocketsResponsibility[]) => void;
}

export function RosterDrawer({
  open,
  roster,
  currentId,
  onClose,
  onLoadItem,
  onToggleStatus,
  onDeleteItem,
  onImportRoster,
}: RosterDrawerProps) {
  const [copiedTsv, setCopiedTsv] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!open) return null;

  const activeCount = countActiveResponsibilities(roster);
  const capPercent = Math.min(100, Math.round((activeCount / ACTIVE_HARD_CAP) * 100));

  async function handleCopyRosterTsv() {
    if (roster.length === 0) return;
    try {
      await navigator.clipboard.writeText(compileRosterTsv(roster));
      setCopiedTsv(true);
      window.setTimeout(() => setCopiedTsv(false), 1800);
    } catch {
      // Ignore clipboard permission failures
    }
  }

  function handleExportJson() {
    const blob = new Blob([JSON.stringify(roster, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "rockets-roster.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function handleFileImport(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (Array.isArray(parsed)) {
          onImportRoster(parsed as RocketsResponsibility[]);
        }
      } catch {
        // Invalid JSON silently ignored
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="My ROCKETS Roster"
    >
      <div className="flex h-full w-full max-w-lg flex-col border-l border-[#dcd6c9] bg-[#f7f5f0] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#e4dfd4] bg-white px-5 py-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#141619]">
              My ROCKETS Roster
            </h2>
            <p className="text-xs text-[#5a606b]">
              Saved locally in your browser. Start with 1–2 jobs; cap around 10–12 active.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#5a606b] transition hover:bg-[#f1eee7] hover:text-[#141619]"
            aria-label="Close roster drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Capacity Meter */}
        <div className="border-b border-[#e4dfd4] bg-[#faf9f6] px-5 py-3.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#141619]">
              Active Responsibilities
            </span>
            <span
              className={`font-mono font-bold ${
                activeCount > ACTIVE_HARD_CAP
                  ? "text-rose-700"
                  : activeCount >= ACTIVE_SOFT_CAP
                    ? "text-amber-700"
                    : "text-emerald-700"
              }`}
            >
              {activeCount} / {ACTIVE_HARD_CAP} recommended max
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#e8e3d9]">
            <div
              className={`h-full rounded-full transition-all ${
                activeCount > ACTIVE_HARD_CAP
                  ? "bg-rose-500"
                  : activeCount >= ACTIVE_SOFT_CAP
                    ? "bg-amber-500"
                    : "bg-emerald-500"
              }`}
              style={{ width: `${capPercent}%` }}
            />
          </div>
          <p className="mt-1.5 text-[11px] text-[#7b766c]">
            Tip: Pause instead of deleting — <code className="font-mono">Paused</code>{" "}
            stops the schedule while keeping all refined rules intact.
          </p>
        </div>

        {/* List */}
        <div className="flex-1 space-y-2.5 overflow-y-auto p-5">
          {roster.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#d4cec1] bg-white p-8 text-center">
              <p className="font-display text-sm font-bold text-[#141619]">
                No saved responsibilities yet
              </p>
              <p className="mt-1 text-xs text-[#5a606b]">
                Click <strong>Save to Roster</strong> in the studio panel to store
                your configured responsibilities here.
              </p>
            </div>
          ) : (
            roster.map((item) => {
              const isCurrent = item.id === currentId;
              const isActive = item.status === "Active";
              return (
                <div
                  key={item.id}
                  className={`rounded-xl border bg-white p-3.5 transition ${
                    isCurrent
                      ? "border-[#ea580c] ring-1 ring-orange-500/20"
                      : "border-[#e4dfd4]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onLoadItem(item);
                        onClose();
                      }}
                      className="flex-1 text-left"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                            item.status === "Active"
                              ? "bg-emerald-50 text-emerald-700"
                              : item.status === "Paused"
                                ? "bg-amber-50 text-amber-800"
                                : item.status === "Blocked"
                                  ? "bg-rose-50 text-rose-700"
                                  : "bg-[#f1eee7] text-[#5a606b]"
                          }`}
                        >
                          {item.status}
                        </span>
                        <span className="font-mono text-[10px] text-[#7b766c]">
                          {item.timezone || "No TZ"}
                        </span>
                      </div>
                      <h3 className="mt-1 font-display text-sm font-bold text-[#141619] hover:text-[#ea580c]">
                        {item.responsibility || "Untitled responsibility"}
                      </h3>
                      <p className="mt-0.5 line-clamp-1 text-xs text-[#5a606b]">
                        {item.cadenceSummary || "No cadence set"}
                      </p>
                    </button>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          onToggleStatus(item.id, isActive ? "Paused" : "Active")
                        }
                        className="rounded-lg border border-[#e4dfd4] p-1.5 text-[#5a606b] transition hover:border-[#141619] hover:text-[#141619]"
                        title={isActive ? "Pause responsibility" : "Mark Active"}
                      >
                        {isActive ? (
                          <Pause className="h-3.5 w-3.5" />
                        ) : (
                          <Play className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteItem(item.id)}
                        className="rounded-lg border border-[#e4dfd4] p-1.5 text-[#5a606b] transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
                        title="Delete from local roster"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Export/Import */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e4dfd4] bg-white px-5 py-3.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyRosterTsv}
              disabled={roster.length === 0}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#141619] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#2a2e35] disabled:opacity-40"
            >
              {copiedTsv ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Copied TSV
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Sheets TSV
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleExportJson}
              disabled={roster.length === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#dcd6c9] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#141619] transition hover:border-[#141619] disabled:opacity-40"
            >
              <Download className="h-3.5 w-3.5" />
              Export JSON
            </button>
          </div>

          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleFileImport}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#dcd6c9] bg-[#f7f5f0] px-2.5 py-1.5 text-xs font-semibold text-[#5a606b] transition hover:border-[#141619] hover:text-[#141619]"
            >
              <Upload className="h-3.5 w-3.5" />
              Import JSON
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
