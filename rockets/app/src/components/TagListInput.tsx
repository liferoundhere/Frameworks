"use client";

import { useState, type KeyboardEvent } from "react";
import { Plus, X } from "lucide-react";

interface TagListInputProps {
  label: string;
  placeholder: string;
  items: string[];
  onChange: (next: string[]) => void;
  suggestions?: string[];
  tone?: "neutral" | "emerald" | "amber" | "rose";
}

const TONE_BADGE: Record<NonNullable<TagListInputProps["tone"]>, string> = {
  neutral: "border-[#dcd6c9] bg-[#f7f5f0] text-[#141619]",
  emerald: "border-emerald-200 bg-emerald-50 text-emerald-900",
  amber: "border-amber-200 bg-amber-50 text-amber-900",
  rose: "border-rose-200 bg-rose-50 text-rose-900",
};

export function TagListInput({
  label,
  placeholder,
  items,
  onChange,
  suggestions = [],
  tone = "neutral",
}: TagListInputProps) {
  const [draft, setDraft] = useState("");

  function addItem(raw: string) {
    const clean = raw.trim();
    if (!clean) return;
    if (items.some((x) => x.toLowerCase() === clean.toLowerCase())) {
      setDraft("");
      return;
    }
    onChange([...items, clean]);
    setDraft("");
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      addItem(draft);
    }
  }

  function removeItem(idx: number) {
    onChange(items.filter((_, i) => i !== idx));
  }

  const unusedSuggestions = suggestions.filter(
    (s) => !items.some((x) => x.toLowerCase() === s.toLowerCase()),
  );

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold uppercase tracking-wider text-[#5a606b]">
        {label}
      </label>

      {items.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {items.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium ${TONE_BADGE[tone]}`}
            >
              <span>{item}</span>
              <button
                type="button"
                onClick={() => removeItem(idx)}
                className="rounded p-0.5 opacity-60 transition hover:bg-black/10 hover:opacity-100"
                aria-label={`Remove ${item}`}
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}

      <div className="flex gap-1.5">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="w-full rounded-lg border border-[#dcd6c9] bg-white px-3 py-1.5 text-sm text-[#141619] placeholder:text-[#989388] focus:border-[#ea580c] focus:outline-none focus:ring-2 focus:ring-orange-500/15"
        />
        <button
          type="button"
          onClick={() => addItem(draft)}
          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#dcd6c9] bg-[#f7f5f0] px-2.5 py-1.5 text-xs font-semibold text-[#141619] transition hover:border-[#141619]"
        >
          <Plus className="h-3.5 w-3.5" />
          Add
        </button>
      </div>

      {unusedSuggestions.length > 0 && (
        <div className="flex flex-wrap items-center gap-1 pt-0.5">
          <span className="text-[11px] text-[#8a8478]">Quick add:</span>
          {unusedSuggestions.slice(0, 6).map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => addItem(suggestion)}
              className="rounded-md border border-dashed border-[#d4cec1] px-2 py-0.5 text-[11px] text-[#5a606b] transition hover:border-[#ea580c] hover:bg-orange-50/50 hover:text-[#141619]"
            >
              + {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
