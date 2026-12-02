import type { Request, Response } from "express";
import Anthropic from "@anthropic-ai/sdk";
import { parseOrThrow } from "../utils/validation";
import { askSchema, readingLabels } from "../schemas/reading.schema";
import { listPeople } from "../services/person.service";
import { askAboutCharts, importChartFromImages } from "../services/claude.service";
import { getAnthropic } from "../config/anthropic";
import { ApiError } from "../utils/ApiError";
import { userId } from "../middlewares/auth.middleware";
import { getUser } from "../services/auth.service";

function friendlyClaudeError(error: unknown): string {
  if (error instanceof Anthropic.RateLimitError) return "Muitas perguntas seguidas. Espere um pouco e tente de novo.";
  if (error instanceof Anthropic.APIError) return "O Claude não respondeu agora. Tente de novo em instantes.";
  return "Não deu para terminar a resposta. Tente de novo.";
}

/**
 * Responde em texto puro, em pedaços (streaming), para a resposta aparecer enquanto é escrita.
 * Erros antes do primeiro pedaço viram JSON normal ({ success: false, message }).
 */
export async function ask(req: Request, res: Response) {
  const data = parseOrThrow(askSchema, req.body, { ...readingLabels, person_ids: "Pessoas" });
  getAnthropic(); // 503 imediato se a chave não estiver configurada

  const wanted = new Set(data.person_ids);
  const [user, everyone] = await Promise.all([getUser(userId(req)), listPeople(userId(req))]);
  const people = everyone.filter((p) => wanted.has(p.id));
  if (!people.length) throw ApiError.badRequest("Escolha ao menos uma pessoa que ainda exista.");

  const controller = new AbortController();
  res.on("close", () => controller.abort());

  try {
    await askAboutCharts(
      people,
      data.question,
      user.name,
      (delta) => {
        if (!res.headersSent) {
          res.status(200);
          res.setHeader("Content-Type", "text/plain; charset=utf-8");
          res.setHeader("Cache-Control", "no-cache, no-transform");
          res.setHeader("X-Accel-Buffering", "no");
        }
        res.write(delta);
      },
      controller.signal
    );
    res.end();
  } catch (error) {
    if (controller.signal.aborted) return;
    if (!res.headersSent) {
      if (error instanceof ApiError) throw error;
      console.error(error);
      throw new ApiError(502, friendlyClaudeError(error));
    }
    console.error(error);
    res.end(`\n\n(${friendlyClaudeError(error)})`);
  }
}

export async function importChart(req: Request, res: Response) {
  const files = (req.files as Express.Multer.File[] | undefined) ?? [];
  if (!files.length) throw ApiError.badRequest("Envie ao menos um print do mapa.");
  try {
    const placements = await importChartFromImages(files);
    res.json({ success: true, data: { placements } });
  } catch (error) {
    if (error instanceof ApiError) throw error;
    console.error(error);
    throw new ApiError(502, friendlyClaudeError(error));
  }
}
