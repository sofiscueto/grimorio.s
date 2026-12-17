/**
 * Base dos testes de Harry Potter da onda 4 ("Qual personagem você seria?" e "Qual família bruxa você seria?").
 * Cada resultado é escrito uma vez só, com tudo junto: o que aparece no teste (nome, frase, descrição, perfil) e o
 * que aparece na página do resultado (fortes, desafios, dia a dia e quem é na história). O teste e o guia saem daqui.
 *
 * Perfil: os seis traços de perfil.ts, de -2 a 2: [ousadia, social, coração, ordem, bondade, liderança].
 * Imagem: o medalhão em public/images/testes/<pasta>/<key>.webp; sem medalhão ainda, o brasão da casa (ou o emblema
 * da escola, para quem não estudou em Hogwarts).
 */

import type { Categoria } from "../comum";
import type { GuiaResultado } from "../../guia/testes";
import type { Perfil } from "../perfil";

export type Casa = "g" | "s" | "c" | "l" | null;

const CASA: Record<Exclude<Casa, null>, { cor: string; brasao: string }> = {
  g: { cor: "#a6192e", brasao: "/images/brasao-grifinoria.webp" },
  s: { cor: "#1a6b3c", brasao: "/images/brasao-sonserina.webp" },
  c: { cor: "#1f3c88", brasao: "/images/brasao-corvinal.webp" },
  l: { cor: "#d9a400", brasao: "/images/brasao-lufalufa.webp" },
};
const SEM_CASA = { cor: "#8a6f3c", brasao: "/images/emblema-escola.webp" };

export interface ResultadoHP {
  key: string;
  name: string;
  casa: Casa;
  sub: string;
  perfil: Perfil;
  /** Pode ter marcas de gênero ({a}, [a|o|e]). */
  description: string;
  guia: GuiaResultado;
}

/**
 * Um resultado. fortes e desafios vêm numa string só, separados por "|", para a lista ficar curta de ler.
 * Ex.: r("harry", "Harry Potter", "g", "O menino que sobreviveu", [2, 0, 1, -1, 2, 1], "Você…", "Coragem|Lealdade|…", "…|…", "No dia a dia…", "Na história…")
 */
export const r = (
  key: string,
  name: string,
  casa: Casa,
  sub: string,
  perfil: Perfil,
  description: string,
  fortes: string,
  desafios: string,
  diaADia: string,
  historia: string,
): ResultadoHP => ({
  key,
  name,
  casa,
  sub,
  perfil,
  description,
  guia: { fortes: fortes.split("|"), desafios: desafios.split("|"), diaADia, historia },
});

/** Transforma a lista no que o teste e o guia usam. `imagens` = medalhões já salvos na pasta. */
export function montarResultados(lista: ResultadoHP[], pasta: string, imagens: Set<string>) {
  const dupla = (key: string) => imagens.has(`${key}-antes`) && imagens.has(`${key}-depois`);
  const categorias: Categoria[] = lista.map((x) => {
    const casa = x.casa ? CASA[x.casa] : SEM_CASA;
    return {
      key: x.key,
      name: x.name,
      sub: x.sub,
      emoji: "",
      color: casa.cor,
      imagem: dupla(x.key) ? `/images/testes/${pasta}/${x.key}-antes.webp` : imagens.has(x.key) ? `/images/testes/${pasta}/${x.key}.webp` : casa.brasao,
      // duas fotos (ex.: voldemort-antes e voldemort-depois): aparecem lado a lado no resultado
      imagemDepois: dupla(x.key) ? `/images/testes/${pasta}/${x.key}-depois.webp` : undefined,
      description: x.description,
    };
  });
  const perfis = Object.fromEntries(lista.map((x) => [x.key, x.perfil])) as Record<string, Perfil>;
  const guia = Object.fromEntries(lista.map((x) => [x.key, x.guia])) as Record<string, GuiaResultado>;
  return { categorias, perfis, guia };
}
