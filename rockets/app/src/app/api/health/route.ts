import { NextResponse } from "next/server";
import { resolveProviderConfig } from "@/lib/ai/provider";

export async function GET() {
  const aiConfig = resolveProviderConfig();
  return NextResponse.json({
    status: "ok",
    app: "rockets-studio",
    phase: 1,
    roadmap: {
      phase1: "active",
      phase2AiCompiler: aiConfig.apiKey ? "configured" : "planned",
      phase3SkillGenerator: "preview",
    },
    defaultAiProvider: aiConfig.provider,
    timestamp: new Date().toISOString(),
  });
}
