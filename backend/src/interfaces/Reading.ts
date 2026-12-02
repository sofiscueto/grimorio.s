export interface ReadingRow {
  id: number;
  user_id: number | null;
  question: string;
  answer: string;
  created_at: Date;
}

export interface Reading {
  id: number;
  question: string;
  answer: string;
  created_at: string;
  person_ids: number[];
}

export interface ReadingInput {
  question: string;
  answer: string;
  person_ids: number[];
}
