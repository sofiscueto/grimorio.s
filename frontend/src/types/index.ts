import type { PointKey } from "@/lib/astro";
import type { TesteId } from "@/lib/testes/comum";

export interface Placement {
  /** 0 = Áries … 11 = Peixes */
  sign: number;
  degree: number | null;
  retrograde: boolean;
}

export type Placements = Partial<Record<PointKey, Placement>>;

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
  relation: string;
  birth_info: string;
  birth_name: string;
  placements: Placements;
}

export interface Reading {
  id: number;
  question: string;
  answer: string;
  created_at: string;
  person_ids: number[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export type QuizKind = "hogwarts" | "semideus" | TesteId;

export interface QuizResult<T = unknown> {
  person_id: number;
  quiz: QuizKind;
  result: T;
  updated_at: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
}
