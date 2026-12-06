"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { OFFICIAL_PRESETS, PRESET_CATEGORIES } from "@/lib/rockets/presets";
import type { RocketsResponsibility } from "@/lib/rockets/types";

interface PresetLibraryModalProps {
  open: boolean;
  onClose: () => void;
  onSelectPreset: (preset: RocketsResponsibility) => void;
}

export function PresetLibraryModal({
  open,
  onClose,
  onSelectPreset,
}: PresetLibraryModalProps) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OFFICIAL_PRESETS.filter((item) => {
      const catMatch = category === "All" || item.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.responsibility.toLowerCase().includes(q) ||
        item.role.toLowerCase().includes(q) ||
        item.operationsSummary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Official ROCKETS Preset Library"
    >
      <div className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#dcd6c9] bg-[#f7f5f0] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#e4dfd4] bg-white px-5 py-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#141619]">
              24 Official ROCKETS Presets
            </h2>
            <p className="text-xs text-[#5a606b]">
              From Riley Brown&apos;s official ROCKETS Responsibilities Template.
              Click any card to load and customize it in Studio.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#5a606b] transition hover:bg-[#f1eee7] hover:text-[#141619]"
            aria-label="Close preset library"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Search & Categories */}
        <div className="space-y-3 border-b border-[#e4dfd4] bg-[#faf9f6] px-5 py-3">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#8a8478]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by job, tool, or role (e.g., GitHub, Slack, inbox, sponsor, invoice)..."
              className="w-full rounded-xl border border-[#dcd6c9] bg-white py-2 pr-3 pl-9 text-sm text-[#141619] placeholder:text-[#989388] focus:border-[#ea580c] focus:outline-none focus:ring-2 focus:ring-orange-500/15"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {PRESET_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                  category === cat
                    ? "border-[#141619] bg-[#141619] text-white"
                    : "border-[#dcd6c9] bg-white text-[#5a606b] hover:border-[#141619] hover:text-[#141619]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid flex-1 grid-cols-1 gap-3 overflow-y-auto p-5 md:grid-cols-2">
          {filtered.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                onSelectPreset({
                  ...preset,
                  updatedAt: new Date().toISOString(),
                });
                onClose();
              }}
              className="group flex flex-col justify-between rounded-xl border border-[#e4dfd4] bg-white p-4 text-left transition hover:border-[#ea580c] hover:shadow-sm"
            >
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="rounded-md bg-[#f1eee7] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-[#5a606b]">
                    {preset.category} · {preset.role}
                  </span>
                  <span className="font-mono text-[10px] text-[#7b766c]">
                    {preset.term}
                  </span>
                </div>
                <h3 className="font-display text-sm font-bold text-[#141619] group-hover:text-[#ea580c]">
                  {preset.responsibility}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5a606b]">
                  {preset.operationsSummary}
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-[#f1eee7] pt-2.5 text-[11px] text-[#7b766c]">
                <span className="truncate pr-2">{preset.cadenceSummary}</span>
                <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#ea580c]">
                  Load
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          ))}

          {filtered.length === 0 && (
            <div className="col-span-full py-10 text-center text-sm text-[#5a606b]">
              No presets matched &ldquo;{query}&rdquo;.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
