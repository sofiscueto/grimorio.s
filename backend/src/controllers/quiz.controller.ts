import type { Request, Response } from "express";
import * as quizService from "../services/quiz.service";
import { QUIZZES, quizSchemas, type Quiz } from "../schemas/quiz.schema";
import { parseOrThrow } from "../utils/validation";
import { parseId } from "../utils/params";
import { ApiError } from "../utils/ApiError";
import { userId } from "../middlewares/auth.middleware";

function parseQuiz(value: unknown): Quiz {
  if (typeof value === "string" && (QUIZZES as readonly string[]).includes(value)) return value as Quiz;
  throw ApiError.badRequest(`Teste inválido (use: ${QUIZZES.join(", ")})`);
}

export async function list(req: Request, res: Response) {
  const quiz = req.query.quiz ? parseQuiz(req.query.quiz) : undefined;
  res.json({ success: true, data: await quizService.listResults(userId(req), quiz) });
}

export async function save(req: Request, res: Response) {
  const quiz = parseQuiz(req.params.quiz);
  const result = parseOrThrow(quizSchemas[quiz], req.body, {
    house: "Casa",
    result: "Resultado",
    parent: "Parente divino",
    scores: "Pontuação",
    method: "Modo do teste",
  });
  const saved = await quizService.saveResult(userId(req), parseId(req.params.id), quiz, result);
  res.json({ success: true, data: saved });
}

export async function remove(req: Request, res: Response) {
  await quizService.deleteResult(userId(req), parseId(req.params.id), parseQuiz(req.params.quiz));
  res.status(204).send();
}
