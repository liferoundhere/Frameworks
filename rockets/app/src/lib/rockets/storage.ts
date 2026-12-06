import type { RocketsResponsibility } from "./types.ts";

export const ROSTER_STORAGE_KEY = "rockets-studio.roster.v1";
export const DRAFT_STORAGE_KEY = "rockets-studio.draft.v1";

/** Riley Brown's recommended active ceiling: ramp to 10-12 responsibilities max. */
export const ACTIVE_SOFT_CAP = 10;
export const ACTIVE_HARD_CAP = 12;

export function countActiveResponsibilities(items: RocketsResponsibility[]): number {
  return items.filter((item) => item.status === "Active").length;
}

export function loadRosterFromStorage(): RocketsResponsibility[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(ROSTER_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as RocketsResponsibility[]) : [];
  } catch {
    return [];
  }
}

export function saveRosterToStorage(items: RocketsResponsibility[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ROSTER_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts
  }
}

export function loadDraftFromStorage(): RocketsResponsibility | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as RocketsResponsibility;
  } catch {
    return null;
  }
}

export function saveDraftToStorage(draft: RocketsResponsibility): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // Ignore storage quota errors
  }
}
