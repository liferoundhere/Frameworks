"use client";

import { useEffect, useMemo, useState } from "react";
import { ExternalLink, RotateCcw, Sparkles } from "lucide-react";
import { lintResponsibility } from "@/lib/rockets/linter";
import {
  createBlankResponsibility,
  OFFICIAL_PRESETS,
} from "@/lib/rockets/presets";
import {
  countActiveResponsibilities,
  loadDraftFromStorage,
  loadRosterFromStorage,
  saveDraftToStorage,
  saveRosterToStorage,
} from "@/lib/rockets/storage";
import type {
  ResponsibilityStatus,
  RocketsLetter,
  RocketsResponsibility,
} from "@/lib/rockets/types";
import { HeaderBar } from "./HeaderBar";
import { LetterNav } from "./LetterNav";
import { OutputPanel } from "./OutputPanel";
import { PresetLibraryModal } from "./PresetLibraryModal";
import { ResponsibilityForm } from "./ResponsibilityForm";
import { RosterDrawer } from "./RosterDrawer";

export function RocketsStudio() {
  const [current, setCurrent] = useState<RocketsResponsibility>(
    () => OFFICIAL_PRESETS[0],
  );
  const [roster, setRoster] = useState<RocketsResponsibility[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [activeLetter, setActiveLetter] = useState<RocketsLetter>("R");
  const [presetsOpen, setPresetsOpen] = useState(false);
  const [rosterOpen, setRosterOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const savedRoster = loadRosterFromStorage();
    const savedDraft = loadDraftFromStorage();
    setRoster(savedRoster);
    if (savedDraft) {
      setCurrent(savedDraft);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveDraftToStorage(current);
  }, [current, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    saveRosterToStorage(roster);
  }, [roster, hydrated]);

  const lintReport = useMemo(() => lintResponsibility(current), [current]);
  const activeCount = useMemo(
    () => countActiveResponsibilities(roster),
    [roster],
  );
  const isSavedInRoster = useMemo(
    () => roster.some((item) => item.id === current.id),
    [roster, current.id],
  );

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2600);
  }

  function handlePatch(patch: Partial<RocketsResponsibility>) {
    setCurrent((prev) => ({
      ...prev,
      ...patch,
      updatedAt: new Date().toISOString(),
    }));
  }

  function handleJumpToLetter(letter: RocketsLetter) {
    setActiveLetter(letter);
    const el = document.getElementById(`rockets-section-${letter}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleSaveToRoster() {
    const stamped: RocketsResponsibility = {
      ...current,
      updatedAt: new Date().toISOString(),
    };
    setRoster((prev) => {
      const exists = prev.some((i) => i.id === stamped.id);
      if (exists) {
        return prev.map((i) => (i.id === stamped.id ? stamped : i));
      }
      return [stamped, ...prev];
    });
    notify(
      isSavedInRoster
        ? "Updated in your local ROCKETS Roster."
        : "Saved to your local ROCKETS Roster.",
    );
  }

  function handleToggleRosterStatus(
    id: string,
    nextStatus: ResponsibilityStatus,
  ) {
    setRoster((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: nextStatus, updatedAt: new Date().toISOString() }
          : item,
      ),
    );
    if (current.id === id) {
      handlePatch({ status: nextStatus });
    }
  }

  function handleDeleteRosterItem(id: string) {
    setRoster((prev) => prev.filter((item) => item.id !== id));
    notify("Removed from local Roster.");
  }

  function handleImportRoster(items: RocketsResponsibility[]) {
    setRoster(items);
    notify(`Imported ${items.length} responsibility item(s).`);
  }

  return (
    <div className="min-h-screen bg-[#f7f5f0]">
      <HeaderBar
        rosterCount={roster.length}
        activeCount={activeCount}
        onOpenPresets={() => setPresetsOpen(true)}
        onOpenRoster={() => setRosterOpen(true)}
        onNewBlank={() => {
          setCurrent(createBlankResponsibility());
          setActiveLetter("R");
          notify("Started a blank ROCKETS responsibility.");
        }}
      />

      {/* Compact Mission Banner */}
      <div className="blueprint-grid border-b border-[#e4dfd4] bg-[#faf8f3]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5a606b]">
            <span className="font-semibold text-[#141619]">
              7-Field Responsibility Builder
            </span>
            <span>
              Fill <strong className="font-mono text-[#ea580c]">R·O·C·K·E·T·S</strong>{" "}
              → lint guardrails → compile into Agent Handoff, Lifecycle Prompts,
              Google Sheets TSV, or Universal{" "}
              <code className="font-mono text-[#141619]">SKILL.md</code>.
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <button
              type="button"
              onClick={() => {
                setCurrent(OFFICIAL_PRESETS[0]);
                notify("Reset to Riley's 'Keep my editor unblocked' preset.");
              }}
              className="inline-flex items-center gap-1 font-semibold text-[#5a606b] transition hover:text-[#141619]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Demo Preset
            </button>
            <a
              href="https://www.youtube.com/watch?v=djB-2L5STiA"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#ea580c] transition hover:text-[#c2410c]"
            >
              Watch Video
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Split Workspace */}
      <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6">
        <div className="mb-5">
          <LetterNav
            letterStatus={lintReport.letterStatus}
            activeLetter={activeLetter}
            onJumpTo={handleJumpToLetter}
          />
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ResponsibilityForm
              value={current}
              checks={lintReport.checks}
              activeLetter={activeLetter}
              onFocusLetter={setActiveLetter}
              onChange={handlePatch}
            />
          </div>

          <div className="lg:col-span-5">
            <OutputPanel
              responsibility={current}
              lintReport={lintReport}
              isSavedInRoster={isSavedInRoster}
              onJumpToLetter={handleJumpToLetter}
              onSaveToRoster={handleSaveToRoster}
            />
          </div>
        </div>

        {/* 3-Phase Evolution Footer */}
        <footer className="mt-12 rounded-2xl border border-[#e4dfd4] bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f1eee7] pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#ea580c]" />
              <h2 className="font-display text-sm font-bold text-[#141619]">
                ROCKETS Studio Roadmap
              </h2>
            </div>
            <span className="font-mono text-[11px] text-[#7b766c]">
              liferoundhere/Frameworks · rockets
            </span>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-3 text-xs md:grid-cols-3">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3">
              <span className="font-mono text-[10px] font-bold uppercase text-emerald-800">
                Phase 1 · Live Now
              </span>
              <p className="mt-1 font-semibold text-[#141619]">
                Interactive Builder &amp; Guardrail Linter
              </p>
              <p className="mt-0.5 text-[#5a606b]">
                24 official presets, deterministic ROCKETS linting, Handoff + 7
                Lifecycle prompts, Google Sheets TSV, and local Roster.
              </p>
            </div>
            <div className="rounded-xl border border-[#e4dfd4] bg-[#faf9f6] p-3">
              <span className="font-mono text-[10px] font-bold uppercase text-[#ea580c]">
                Phase 2 · Next
              </span>
              <p className="mt-1 font-semibold text-[#141619]">
                AI-Guided Prompt Compiler
              </p>
              <p className="mt-0.5 text-[#5a606b]">
                Describe a pain point in plain English; provider-agnostic AI
                (Gemini default + OpenAI/Anthropic) interviews you &amp; hardens
                guardrails.
              </p>
            </div>
            <div className="rounded-xl border border-[#e4dfd4] bg-[#faf9f6] p-3">
              <span className="font-mono text-[10px] font-bold uppercase text-[#5a606b]">
                Phase 3 · Final Output
              </span>
              <p className="mt-1 font-semibold text-[#141619]">
                Universal Agent Skill Generator
              </p>
              <p className="mt-0.5 text-[#5a606b]">
                Compile verified responsibilities into drop-in{" "}
                <code className="font-mono">SKILL.md</code> bundles + references
                for Antigravity, Claude Code, Codex, and OpenClaw.
              </p>
            </div>
          </div>
        </footer>
      </main>

      {/* Modals & Drawers */}
      <PresetLibraryModal
        open={presetsOpen}
        onClose={() => setPresetsOpen(false)}
        onSelectPreset={(preset) => {
          setCurrent(preset);
          setActiveLetter("R");
          notify(`Loaded preset: ${preset.responsibility}`);
        }}
      />

      <RosterDrawer
        open={rosterOpen}
        roster={roster}
        currentId={current.id}
        onClose={() => setRosterOpen(false)}
        onLoadItem={(item) => {
          setCurrent(item);
          setActiveLetter("R");
          notify(`Loaded "${item.responsibility}" from Roster.`);
        }}
        onToggleStatus={handleToggleRosterStatus}
        onDeleteItem={handleDeleteRosterItem}
        onImportRoster={handleImportRoster}
      />

      {/* Toast */}
      {toast && (
        <div className="fixed right-5 bottom-5 z-50 rounded-xl border border-[#272e3a] bg-[#141619] px-4 py-2.5 text-xs font-semibold text-white shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}
