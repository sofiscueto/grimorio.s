import { z } from "zod";

/**
 * Testes da aba "Testes": todos guardam o resultado no mesmo formato (testeResultSchema).
 * Ao criar um teste novo no site, acrescente o id aqui. A coluna quiz_results.quiz aceita até 30 caracteres.
 */
export const TESTES = ["narnia", "avatar", "amor", "mbti", "mbti-cognitivo", "fadas", "vorazes", "divergente", "terra-media", "winx", "cacadores", "dere", "poneis", "pokemon", "eneagrama", "descendentes", "crepusculo", "monster", "temperamentos", "emocoes", "vingadores", "xmen", "liga", "gotham", "stranger", "tvd", "originals", "bridgerton", "disney", "sanrio", "fnaf", "alinhamento", "estetica", "tarot", "scream", "barbie", "mitologia", "nordica", "bigfive", "disc", "arquetipos", "inteligencias", "virtudes", "pecados", "futebol", "basquete", "apego", "defesa", "sombra", "comunicacao", "conflito", "necessidades", "papel", "flags", "trope", "romance", "estacao", "flor", "pedra", "cor", "perfume", "criatura", "poder", "elemento", "maldicao", "stopmotion", "starwars", "got", "hp-personagem", "hp-familia", "ursinhos", "wandinha", "cyberpunk", "pixar-toystory", "pixar-nemo", "pixar-monstros", "pixar-incriveis", "pixar-ratatouille", "pixar-up", "pixar-walle", "pixar-viva", "pixar-carros", "pixar-inseto", "pixar-dinossauro", "pixar-luca", "pixar-elementos", "pixar-soul", "pixar-red", "pixar-irmaos", "dw-shrek", "dw-dragao", "dw-kungfu", "dw-madagascar", "dw-croods", "dw-gato", "dw-trolls", "dw-megamente", "dw-robo"] as const;

export const QUIZZES = ["hogwarts", "semideus", ...TESTES] as const;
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

const testeKey = z.string().trim().min(1).max(30);

/** Testes da aba "Testes": resultado principal, segundo lugar, porcentagens e detalhes próprios de cada teste. */
export const testeResultSchema = z.object({
  result: testeKey,
  second: testeKey.optional(),
  scores: z.record(testeKey, z.number().min(0).max(100)),
  extra: z.record(testeKey, z.string().trim().max(80)).optional(),
});

export const quizSchemas: Record<Quiz, z.ZodTypeAny> = {
  hogwarts: hogwartsResultSchema,
  semideus: semideusResultSchema,
  // todos os testes da aba Testes usam o mesmo formato
  ...(Object.fromEntries(TESTES.map((id) => [id, testeResultSchema])) as unknown as Record<(typeof TESTES)[number], z.ZodTypeAny>),
};
