"use server";

import { TESTES } from "@/lib/testes";
import { genderizeAmbos } from "@/lib/semideuses";

export interface GrupoGaleria {
  titulo: string;
  imagens: { src: string; nome: string }[];
}

/**
 * Imagens do site que podem virar foto de perfil: os medalhões de cada teste, agrupados pelo teste.
 * Fica no servidor e só é pedida quando a galeria abre, para a página Amigos não carregar a lista inteira.
 */
export async function galeriaDeFotos(): Promise<GrupoGaleria[]> {
  return Object.values(TESTES)
    .map((t) => ({
      titulo: t.titulo,
      imagens: [...t.categorias, ...(t.especiais ?? [])].filter((c) => c.imagem).map((c) => ({ src: c.imagem!, nome: genderizeAmbos(c.name) })),
    }))
    .filter((g) => g.imagens.length > 0)
    .sort((a, b) => a.titulo.localeCompare(b.titulo, "pt-BR"));
}
