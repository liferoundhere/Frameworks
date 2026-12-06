"use client";

import { ROCKETS_META } from "@/lib/rockets/presets";
import type { LintSeverity, RocketsLetter } from "@/lib/rockets/types";

interface LetterNavProps {
  letterStatus: Record<RocketsLetter, LintSeverity>;
  activeLetter: RocketsLetter;
  onJumpTo: (letter: RocketsLetter) => void;
}

const DOT_COLOR: Record<LintSeverity, string> = {
  pass: "bg-emerald-500",
  warning: "bg-amber-500",
  error: "bg-rose-500",
};

export function LetterNav({
  letterStatus,
  activeLetter,
  onJumpTo,
}: LetterNavProps) {
  return (
    <nav
      aria-label="ROCKETS Framework sections"
      className="flex items-center gap-1.5 overflow-x-auto pb-1"
    >
      {ROCKETS_META.map((item) => {
        const status = letterStatus[item.letter];
        const isActive = activeLetter === item.letter;
        return (
          <button
            key={item.letter}
            type="button"
            onClick={() => onJumpTo(item.letter)}
            className={`group flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2 text-left transition ${
              isActive
                ? "border-[#141619] bg-[#141619] text-white shadow-xs"
                : "border-[#e4dfd4] bg-white text-[#141619] hover:border-[#b5aea0]"
            }`}
          >
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-md font-display text-xs font-bold ${
                isActive
                  ? "bg-[#ea580c] text-white"
                  : "bg-[#f1eee7] text-[#141619] group-hover:bg-[#e7e2d7]"
              }`}
            >
              {item.letter}
            </span>
            <span className="hidden text-xs font-semibold sm:inline">
              {item.shortName}
            </span>
            <span
              className={`h-2 w-2 rounded-full ${DOT_COLOR[status]}`}
              title={`${item.name}: ${status}`}
            />
          </button>
        );
      })}
    </nav>
  );
}
