"use client";

import { BookOpen, Layers, Plus, Rocket, Sparkles } from "lucide-react";
import { ACTIVE_HARD_CAP } from "@/lib/rockets/storage";

interface HeaderBarProps {
  rosterCount: number;
  activeCount: number;
  onOpenPresets: () => void;
  onOpenRoster: () => void;
  onNewBlank: () => void;
}

export function HeaderBar({
  rosterCount,
  activeCount,
  onOpenPresets,
  onOpenRoster,
  onNewBlank,
}: HeaderBarProps) {
  const overCap = activeCount > ACTIVE_HARD_CAP;

  return (
    <header className="sticky top-0 z-30 border-b border-[#e4dfd4] bg-[#f7f5f0]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#141619] text-[#f7f5f0] shadow-xs">
            <Rocket className="h-4.5 w-4.5 text-[#ea580c]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-base font-bold tracking-tight text-[#141619] sm:text-lg">
                ROCKETS Studio
              </h1>
              <span className="hidden rounded-full border border-orange-300 bg-orange-50 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-orange-700 sm:inline-flex">
                Phase 1 · Builder
              </span>
            </div>
            <p className="hidden text-xs text-[#5a606b] md:block">
              Hand off bounded agent responsibilities, not one-off tasks.
            </p>
          </div>
        </div>

        {/* Phase Roadmap Pill (desktop) */}
        <div className="hidden items-center gap-1.5 rounded-full border border-[#e4dfd4] bg-white px-2.5 py-1 text-[11px] xl:flex">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#141619] px-2 py-0.5 font-medium text-white">
            1. Studio
          </span>
          <span className="text-[#b5aea0]">→</span>
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[#5a606b]">
            <Sparkles className="h-3 w-3 text-orange-500" />
            2. AI Compiler
          </span>
          <span className="text-[#b5aea0]">→</span>
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[#5a606b]">
            3. SKILL.md Gen
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPresets}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#d6d0c4] bg-white px-3 py-1.5 text-xs font-semibold text-[#141619] shadow-2xs transition hover:border-[#141619] hover:bg-[#faf9f6]"
          >
            <BookOpen className="h-3.5 w-3.5 text-[#ea580c]" />
            <span>24 Presets</span>
          </button>

          <button
            type="button"
            onClick={onOpenRoster}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#d6d0c4] bg-white px-3 py-1.5 text-xs font-semibold text-[#141619] shadow-2xs transition hover:border-[#141619] hover:bg-[#faf9f6]"
          >
            <Layers className="h-3.5 w-3.5 text-[#5a606b]" />
            <span>Roster</span>
            <span
              className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                overCap
                  ? "bg-amber-100 text-amber-800"
                  : "bg-[#f1eee7] text-[#141619]"
              }`}
              title={`${activeCount} active of recommended 10-12 ceiling (${rosterCount} total saved)`}
            >
              {activeCount}/{ACTIVE_HARD_CAP}
            </span>
          </button>

          <button
            type="button"
            onClick={onNewBlank}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#141619] px-3 py-1.5 text-xs font-semibold text-white shadow-2xs transition hover:bg-[#2a2e35]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">New Blank</span>
          </button>
        </div>
      </div>
    </header>
  );
}
