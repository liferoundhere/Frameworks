/**
 * Phase 2 Seam: Provider-Agnostic AI Compiler Adapter
 *
 * Default provider is Google Gemini (`@google/genai`), with clean pluggable
 * support for OpenAI and Anthropic via either server `.env` keys or per-request
 * BYOK headers (never persisted to disk or logged).
 */

import type { RocketsResponsibility } from "../rockets/types.ts";

export type AIProviderId = "gemini" | "openai" | "anthropic";

export const DEFAULT_AI_PROVIDER: AIProviderId = "gemini";

export interface AICompilerConfig {
  provider: AIProviderId;
  model?: string;
  apiKey?: string;
}

export interface InterviewTurn {
  role: "user" | "assistant";
  content: string;
}

export interface InterviewDraftResult {
  draft: Partial<RocketsResponsibility>;
  followUpQuestions: string[];
  guardrailSuggestions: string[];
  providerUsed: AIProviderId;
}

export interface AIProviderAdapter {
  readonly id: AIProviderId;
  readonly defaultModel: string;
  interviewPainPoint(
    painPoint: string,
    history: InterviewTurn[],
    currentDraft: Partial<RocketsResponsibility>,
    config: AICompilerConfig,
  ): Promise<InterviewDraftResult>;
  critiqueGuardrails(
    responsibility: RocketsResponsibility,
    config: AICompilerConfig,
  ): Promise<string[]>;
}

export function resolveProviderConfig(
  override?: Partial<AICompilerConfig>,
): AICompilerConfig {
  const envProvider = (process.env.ROCKETS_AI_PROVIDER ?? DEFAULT_AI_PROVIDER) as AIProviderId;
  const provider: AIProviderId = override?.provider ?? envProvider;

  const envKeyByProvider: Record<AIProviderId, string | undefined> = {
    gemini: process.env.GEMINI_API_KEY,
    openai: process.env.OPENAI_API_KEY,
    anthropic: process.env.ANTHROPIC_API_KEY,
  };

  return {
    provider,
    model: override?.model,
    apiKey: override?.apiKey || envKeyByProvider[provider] || undefined,
  };
}
