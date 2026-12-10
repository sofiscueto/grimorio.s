import { z } from "zod";
import { POINT_KEYS } from "../astro/points";
import { zOptionalText } from "../utils/validation";

export const placementSchema = z.object({
  sign: z.number().int().min(0).max(11),
  degree: z.number().int().min(0).max(29).nullable().default(null),
  retrograde: z.boolean().default(false),
});

export const placementsSchema = z.record(z.enum(POINT_KEYS), placementSchema).default({});

export const personSchema = z.object({
  name: z.string().trim().min(1).max(80),
  relation: zOptionalText(60).transform((v) => v ?? null),
  birth_info: zOptionalText(160).transform((v) => v ?? null),
  birth_name: zOptionalText(160).transform((v) => v ?? null),
  placements: placementsSchema,
});

export const personLabels = {
  name: "Nome",
  relation: "Quem é",
  birth_info: "Nascimento",
  birth_name: "Nome completo de nascimento",
  placements: "Posições",
};
