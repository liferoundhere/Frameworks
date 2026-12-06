import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  compileCanonicalJson,
  compileHandoffPrompt,
  compileLifecyclePrompts,
  compileRosterTsv,
  compileSheetsTsv,
  compileSkillMarkdown,
  slugifySkillName,
} from "./compiler.ts";
import { lintResponsibility } from "./linter.ts";
import {
  createBlankResponsibility,
  OFFICIAL_PRESETS,
} from "./presets.ts";

describe("ROCKETS Official Presets", () => {
  it("loads all 24 official examples with high readiness scores", () => {
    assert.equal(OFFICIAL_PRESETS.length, 24);
    for (const preset of OFFICIAL_PRESETS) {
      const report = lintResponsibility(preset);
      assert.equal(
        report.grade,
        "Launch Ready",
        `Preset ${preset.id} should be Launch Ready, got ${report.grade} (${report.score}): ${JSON.stringify(report.checks.filter((c) => c.severity !== "pass"))}`,
      );
      assert.ok(report.score >= 90, `Preset ${preset.id} score too low: ${report.score}`);
    }
  });
});

describe("ROCKETS Guardrail Linter", () => {
  it("flags critical gaps on a blank responsibility", () => {
    const blank = createBlankResponsibility();
    const report = lintResponsibility(blank);
    assert.equal(report.grade, "Draft");
    assert.equal(report.letterStatus.R, "error");
    assert.equal(report.letterStatus.O, "error");
    assert.equal(report.letterStatus.C, "error");
    assert.equal(report.letterStatus.K, "error");
  });

  it("rejects Active status without a verified test run", () => {
    const item = {
      ...OFFICIAL_PRESETS[0],
      status: "Active" as const,
      lastVerifiedRun: "",
    };
    const report = lintResponsibility(item);
    const verifiedCheck = report.checks.find((c) => c.id === "s-verified");
    assert.equal(verifiedCheck?.severity, "error");
    assert.equal(report.letterStatus.S, "error");
  });

  it("warns when SMS/Text is set as the routine channel", () => {
    const item = {
      ...OFFICIAL_PRESETS[0],
      routineChannel: "SMS Text message",
    };
    const report = lintResponsibility(item);
    const channelCheck = report.checks.find((c) => c.id === "e-channel");
    assert.equal(channelCheck?.severity, "warning");
  });

  it("warns when timezone is missing", () => {
    const item = {
      ...OFFICIAL_PRESETS[0],
      timezone: "",
      cadenceSummary: "Every morning at 8 AM.",
    };
    const report = lintResponsibility(item);
    const tzCheck = report.checks.find((c) => c.id === "c-timezone");
    assert.equal(tzCheck?.severity, "warning");
  });
});

describe("ROCKETS Prompt & Output Compilers", () => {
  const sample = OFFICIAL_PRESETS[0];

  it("compiles Handoff Prompts for all 3 target platforms", () => {
    for (const platform of ["universal", "chatgpt_dots", "coding_agent"] as const) {
      const output = compileHandoffPrompt(sample, platform);
      assert.match(output, /## R · Responsibility/);
      assert.match(output, /## O · Operations & Scope/);
      assert.match(output, /## C · Cadence & Triggers/);
      assert.match(output, /## K · Key Result/);
      assert.match(output, /## E · Engagement/);
      assert.match(output, /## T · Term/);
      assert.match(output, /## S · Status/);
      assert.match(output, /America\/New_York/);
    }
  });

  it("hydrates all 7 official lifecycle prompts", () => {
    const prompts = compileLifecyclePrompts(sample, {
      sheetLink: "https://docs.google.com/spreadsheets/d/demo",
      itemNumber: "2",
      existingRowName: "Keep my editor unblocked",
      machineName: "Mac Mini",
      resultAssessment: "off because a link returned 403",
      ruleChange: "verify HTTP 200 in incognito before clearing",
    });
    assert.equal(prompts.length, 7);
    assert.ok(prompts[2].prompt.includes("Keep my editor unblocked"));
    assert.ok(prompts[2].prompt.includes("https://docs.google.com/spreadsheets/d/demo"));
    assert.ok(prompts[3].prompt.includes("Mac Mini"));
    assert.ok(prompts[4].prompt.includes("verify HTTP 200 in incognito"));
  });

  it("compiles a clean 7-column Google Sheets TSV row and roster export", () => {
    const tsv = compileSheetsTsv({
      ...sample,
      responsibility: "Keep\tmy\neditor unblocked",
    });
    const cols = tsv.split("\t");
    assert.equal(cols.length, 7);
    assert.equal(cols[0], "Keep my editor unblocked");

    const rosterTsv = compileRosterTsv([sample, OFFICIAL_PRESETS[1]]);
    const lines = rosterTsv.split("\n");
    assert.equal(lines.length, 3);
    assert.equal(lines[0].split("\t").length, 7);
  });

  it("compiles valid canonical JSON matching the schema contract", () => {
    const parsed = JSON.parse(compileCanonicalJson(sample));
    assert.equal(parsed.responsibility, "Keep my editor unblocked");
    assert.equal(parsed.cadence_and_triggers.timezone, "America/New_York");
    assert.equal(parsed.status.state, "Proposed");
  });

  it("compiles a valid Phase 3 SKILL.md preview with YAML frontmatter", () => {
    const skillMd = compileSkillMarkdown(sample);
    assert.ok(skillMd.startsWith("---\nname: keep-my-editor-unblocked\n"));
    assert.match(skillMd, /description: "/);
    assert.match(skillMd, /## 4\. Quality Bar & Self-Verification/);
    assert.equal(slugifySkillName("Track v2.video Work Trial!"), "track-v2-video-work-trial");
  });
});
