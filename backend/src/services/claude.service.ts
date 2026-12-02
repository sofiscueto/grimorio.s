import Anthropic from "@anthropic-ai/sdk";
import { CLAUDE_MODEL, getAnthropic } from "../config/anthropic";
import { POINTS, SIGNS, signIndex, type PointKey } from "../astro/points";
import { ApiError } from "../utils/ApiError";
import type { Person, Placements } from "../interfaces/Person";

const ASK_SYSTEM = `Você é uma amiga que entende de astrologia e explica mapa astral de um jeito simples e carinhoso, em português do Brasil, para ler no celular.
Seja breve (até umas 200 palavras, a não ser que peçam mais). Use frases curtas e listas com "-". Não use #, ** nem tabelas.
Use só as posições informadas; se faltar alguma informação, diga.
Quem está perguntando é {{NOME}}: se essa pessoa estiver entre os mapas, fale com ela como "você".`;

const IMPORT_PROMPT = `Estas imagens são prints de um mapa astral (por exemplo, a lista de posições do Astrolink).
Extraia cada posição que aparecer. Grau é o número inteiro de 0 a 29 dentro do signo. Marque retrograde quando houver "R" ou "retrógrado".
Pontos aceitos: ${POINTS.map((p) => `${p.key} = ${p.label}`).join(", ")}.
Omita o que não aparecer nas imagens; não invente posições.`;

function chartText(person: Person): string {
  const parts = POINTS.flatMap(({ key, label }) => {
    const p = person.placements[key];
    if (!p) return [];
    const degree = p.degree != null ? `${String(p.degree).padStart(2, "0")}° ` : "";
    return [`${label} ${degree}${SIGNS[p.sign]}${p.retrograde ? " retrógrado" : ""}`];
  });
  const who = person.relation ? `${person.name} (${person.relation})` : person.name;
  return `${who}: ${parts.join("; ") || "sem posições cadastradas"}`;
}

/**
 * Pergunta ao Claude sobre os mapas das pessoas escolhidas, entregando o texto aos poucos em `onText`.
 * Devolve o texto completo. `signal` interrompe a geração quando o navegador desiste da resposta.
 */
export async function askAboutCharts(
  people: Person[],
  question: string,
  askerName: string,
  onText: (delta: string) => void,
  signal: AbortSignal
): Promise<string> {
  const client = getAnthropic();
  const stream = client.beta.messages.stream(
    {
      model: CLAUDE_MODEL,
      max_tokens: 64000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "medium" },
      system: ASK_SYSTEM.replace("{{NOME}}", askerName),
      messages: [
        {
          role: "user",
          content: `Mapas:\n${people.map(chartText).join("\n")}\n\nPergunta: ${question}`,
        },
      ],
    },
    { signal }
  );

  stream.on("text", (delta) => onText(delta));
  const message = await stream.finalMessage();

  const text = message.content
    .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
    .map((b) => b.text)
    .join("");

  if (message.stop_reason === "refusal") {
    const note = "\n\nNão consigo responder essa pergunta. Tente perguntar de outro jeito.";
    onText(note);
    return text + note;
  }
  return text;
}

const IMPORT_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["placements"],
  properties: {
    placements: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["point", "sign", "degree", "retrograde"],
        properties: {
          point: { type: "string", enum: POINTS.map((p) => p.key) },
          sign: { type: "string", enum: [...SIGNS] },
          degree: { type: "integer" },
          retrograde: { type: "boolean" },
        },
      },
    },
  },
} as const;

type ImageMediaType = "image/jpeg" | "image/png" | "image/gif" | "image/webp";
const IMAGE_TYPES = new Set<string>(["image/jpeg", "image/png", "image/gif", "image/webp"]);

/** Lê prints da lista de posições (Astrolink e afins) e devolve as posições encontradas. */
export async function importChartFromImages(files: Express.Multer.File[]): Promise<Placements> {
  const images = files.filter((f) => IMAGE_TYPES.has(f.mimetype));
  if (!images.length) throw ApiError.badRequest("Envie prints em JPG, PNG, WEBP ou GIF.");

  const client = getAnthropic();
  const message = await client.beta.messages.create({
    model: CLAUDE_MODEL,
    max_tokens: 16000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    output_config: { effort: "low", format: { type: "json_schema", schema: IMPORT_SCHEMA } },
    messages: [
      {
        role: "user",
        content: [
          ...images.map((f) => ({
            type: "image" as const,
            source: { type: "base64" as const, media_type: f.mimetype as ImageMediaType, data: f.buffer.toString("base64") },
          })),
          { type: "text" as const, text: IMPORT_PROMPT },
        ],
      },
    ],
  });

  if (message.stop_reason === "refusal") throw ApiError.badRequest("Não consegui ler esse print. Tente outro.");
  const text = message.content.find((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")?.text ?? "";

  let parsed: { placements: { point: PointKey; sign: string; degree: number; retrograde: boolean }[] };
  try {
    parsed = JSON.parse(text);
  } catch {
    throw ApiError.badRequest("Não consegui ler esse print. Tente outro.");
  }

  const placements: Placements = {};
  for (const item of parsed.placements ?? []) {
    const sign = signIndex(item.sign);
    if (sign < 0 || !POINTS.some((p) => p.key === item.point)) continue;
    const degree = Number.isFinite(item.degree) ? Math.max(0, Math.min(29, Math.round(item.degree))) : null;
    placements[item.point] = { sign, degree, retrograde: Boolean(item.retrograde) };
  }
  return placements;
}
