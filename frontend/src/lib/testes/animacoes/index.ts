/** Todos os testes de filmes (Pixar e DreamWorks), montados a partir de pixar-*.ts e dreamworks.ts. */

import type { TesteDef } from "../comum";
import type { GuiaResultado } from "../../guia/testes";
import { montarFilme, type Filme } from "./base";
import { CARROS, DINOSSAURO, ELEMENTOS, INSETO, IRMAOS, LUCA, RED, SOUL } from "./pixar-2";
import { INCRIVEIS, MONSTROS, NEMO, RATATOUILLE, TOY_STORY, UP, VIVA, WALLE } from "./pixar-1";
import { CROODS, DRAGAO, GATO, KUNGFU, MADAGASCAR, MEGAMENTE, ROBO, SHREK, TROLLS } from "./dreamworks";
import type { FilmeId } from "./lista";

export const FILMES: Filme[] = [
  TOY_STORY, NEMO, MONSTROS, INCRIVEIS, RATATOUILLE, UP, WALLE, VIVA, CARROS, INSETO, DINOSSAURO, LUCA, ELEMENTOS, SOUL, RED, IRMAOS,
  SHREK, DRAGAO, KUNGFU, MADAGASCAR, CROODS, GATO, TROLLS, MEGAMENTE, ROBO,
];

const MONTADOS = FILMES.map((f) => [f.id, montarFilme(f)] as const);

export const TESTES_FILMES = Object.fromEntries(MONTADOS.map(([id, m]) => [id, m.def])) as Record<FilmeId, TesteDef>;
export const GUIA_FILMES = Object.fromEntries(MONTADOS.map(([id, m]) => [id, m.guia])) as Record<FilmeId, Record<string, GuiaResultado>>;
