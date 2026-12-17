"use server";

import { TESTES } from "@/lib/testes";
import { GODS, genderizeAmbos } from "@/lib/semideuses";
import { HOUSES, HOUSE_ORDER, PETS, WOODS, patronusImage, petImage, wandImage } from "@/lib/hogwarts";
import { PATRONO_FORMAS } from "@/lib/patronos";
import { SIGNOS } from "@/lib/signos";
import { godImage } from "@/components/meio/GodIcon";

export interface GrupoGaleria {
  titulo: string;
  imagens: { src: string; nome: string }[];
}

type Img = GrupoGaleria["imagens"][number];

/** Tira imagens repetidas (várias formas de patrono dividem a mesma) e junta os nomes. */
function semRepetir(lista: (Img | null)[]): Img[] {
  const porSrc = new Map<string, string[]>();
  for (const i of lista) {
    if (!i) continue;
    const nomes = porSrc.get(i.src) ?? [];
    if (!nomes.includes(i.nome)) nomes.push(i.nome);
    porSrc.set(i.src, nomes);
  }
  return [...porSrc].map(([src, nomes]) => ({ src, nome: nomes.join(", ") }));
}

const comNome = (src: string | null, nome: string): Img | null => (src ? { src, nome } : null);

/** Os mundos que não são testes da lista: Harry Potter, deuses, signos e elementos. Vêm primeiro na galeria. */
function mundos(): GrupoGaleria[] {
  return [
    {
      titulo: "Harry Potter: casas",
      imagens: HOUSE_ORDER.map((h) => ({ src: `/images/brasao-${h}.webp`, nome: HOUSES[h].name })),
    },
    { titulo: "Harry Potter: mascotes", imagens: semRepetir(PETS.map((p) => comNome(petImage(p.name), p.name))) },
    {
      titulo: "Harry Potter: patronos",
      imagens: semRepetir(PATRONO_FORMAS.map((f) => comNome(patronusImage(f.name), f.name))).sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR")),
    },
    {
      titulo: "Harry Potter: varinhas",
      imagens: semRepetir(WOODS.map((w) => comNome(wandImage(w.name), w.name)))
        .filter((i) => !i.src.endsWith("/varinha.webp"))
        .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR")),
    },
    { titulo: "Deuses gregos", imagens: semRepetir(GODS.map((g) => comNome(godImage(g.key), g.name))) },
    { titulo: "Signos", imagens: semRepetir(SIGNOS.map((s) => comNome(s.imagem, s.nome))) },
    {
      titulo: "Elementos",
      imagens: (["fogo", "terra", "ar", "agua"] as const).map((e) => ({ src: `/images/elementos/${e}.webp`, nome: { fogo: "Fogo", terra: "Terra", ar: "Ar", agua: "Água" }[e] })),
    },
  ].filter((g) => g.imagens.length > 0);
}

/**
 * Imagens do site que podem virar foto de perfil: os mundos (Harry Potter, deuses, signos…) e os medalhões de cada
 * teste, agrupados. Fica no servidor e só é pedida quando a galeria abre, para a página Amigos não carregar tudo.
 */
export async function galeriaDeFotos(): Promise<GrupoGaleria[]> {
  const testes = Object.values(TESTES)
    .map((t) => ({
      titulo: t.titulo,
      imagens: semRepetir([...t.categorias, ...(t.especiais ?? [])].map((c) => comNome(c.imagem ?? null, genderizeAmbos(c.name)))),
    }))
    .filter((g) => g.imagens.length > 0)
    .sort((a, b) => a.titulo.localeCompare(b.titulo, "pt-BR"));
  return [...mundos(), ...testes];
}
