import { z } from "zod";

export const QUIZZES = ["hogwarts", "semideus"] as const;
export type Quiz = (typeof QUIZZES)[number];

const shortText = z.string().trim().max(80);

/** Hogwarts: casa, varinha, patrono e mascote. Vem do teste do site ou do site oficial. */
export const hogwartsResultSchema = z.object({
  source: z.enum(["teste", "oficial"]),
  house: z.enum(["grifinoria", "sonserina", "corvinal", "lufalufa"]),
  scores: z.record(z.string().max(20), z.number().min(0).max(1000)).optional(),
  wand: z
    .object({
      wood: shortText,
      core: shortText,
      length: shortText,
      flexibility: shortText,
    })
    .partial()
    .optional(),
  patronus: shortText.optional(),
  pet: shortText.optional(),
});

/** Meio-Sangue: parente divino, porcentagem de cada deus e modo usado no teste. */
export const semideusResultSchema = z.object({
  parent: z.string().trim().min(1).max(30),
  scores: z.record(z.string().max(30), z.number().min(0).max(100)),
  method: z.enum(["rapido", "detalhado"]),
  tiebreak: z.boolean().optional(),
  hunter: z.boolean().optional(),
});

export const quizSchemas: Record<Quiz, z.ZodTypeAny> = {
  hogwarts: hogwartsResultSchema,
  semideus: semideusResultSchema,
};
