import Anthropic from "@anthropic-ai/sdk";
import { env } from "./env";
import { ApiError } from "../utils/ApiError";

let client: Anthropic | null = null;

/** Cliente do Claude, criado só quando há chave configurada. */
export function getAnthropic(): Anthropic {
  if (!env.ANTHROPIC_API_KEY) {
    throw new ApiError(503, "Perguntar ao Claude não está configurado neste servidor.");
  }
  client ??= new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
  return client;
}

export const CLAUDE_MODEL = env.ANTHROPIC_MODEL;
