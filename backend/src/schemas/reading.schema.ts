import { z } from "zod";

export const readingSchema = z.object({
  question: z.string().trim().min(1).max(500),
  answer: z.string().trim().min(1).max(20000),
  person_ids: z.array(z.number().int().positive()).min(1).max(20),
});

export const askSchema = z.object({
  question: z.string().trim().min(1).max(500),
  person_ids: z.array(z.number().int().positive()).min(1).max(20),
});

export const readingLabels = { question: "Pergunta", answer: "Resposta", person_ids: "Pessoas" };
