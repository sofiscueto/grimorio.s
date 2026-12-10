import type { PointKey } from "../astro/points";

export interface Placement {
  /** Índice do signo (0 = Áries … 11 = Peixes). */
  sign: number;
  /** Grau dentro do signo (0–29), opcional. */
  degree: number | null;
  retrograde: boolean;
}

export type Placements = Partial<Record<PointKey, Placement>>;

export interface PersonRow {
  id: number;
  user_id: number | null;
  name: string;
  relation: string | null;
  birth_info: string | null;
  /** Nome completo de nascimento (opcional), para a Numerologia. */
  birth_name: string | null;
  sort_order: number;
  created_at: Date;
}

export interface PlacementRow {
  id: number;
  person_id: number;
  point: PointKey;
  sign: number;
  degree: number | null;
  retrograde: number | boolean;
}

export interface Person {
  id: number;
  name: string;
  relation: string | null;
  birth_info: string | null;
  /** Nome completo de nascimento (opcional), para a Numerologia. */
  birth_name: string | null;
  placements: Placements;
}

export interface PersonInput {
  name: string;
  relation: string | null;
  birth_info: string | null;
  /** Nome completo de nascimento (opcional), para a Numerologia. */
  birth_name: string | null;
  placements: Placements;
}
