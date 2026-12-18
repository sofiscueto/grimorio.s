/**
 * Arquivo leve (o menu roda no navegador): de qual estúdio é cada teste de filme, na ordem em que aparecem.
 * Os filmes em si (personagens e textos) ficam em pixar-*.ts e dreamworks.ts. Ao criar um filme, acrescente aqui também.
 */

export type Estudio = "pixar" | "dreamworks";

/** `capa`: public/images/testes/animacoes-<estúdio>-bg.webp (e -bg-mobile): cartão e topo da página do estúdio. */
export const ESTUDIOS: Record<Estudio, { nome: string; href: string; cor: string; texto: string; capa: { desktop: string; mobile: string } }> = {
  pixar: { nome: "Pixar", href: "/animacoes/pixar", cor: "#3a8fd0", texto: "Toy Story, Procurando Nemo, Os Incríveis, Up, Viva e mais.", capa: { desktop: "/images/testes/animacoes-pixar-bg.webp", mobile: "/images/testes/animacoes-pixar-bg-mobile.webp" } },
  dreamworks: { nome: "DreamWorks", href: "/animacoes/dreamworks", cor: "#7aa83a", texto: "Shrek, Como Treinar o Seu Dragão, Kung Fu Panda, Madagascar e mais.", capa: { desktop: "/images/testes/animacoes-dreamworks-bg.webp", mobile: "/images/testes/animacoes-dreamworks-bg-mobile.webp" } },
};

export const FILMES_PIXAR = [
  "pixar-toystory", "pixar-nemo", "pixar-monstros", "pixar-incriveis", "pixar-ratatouille", "pixar-up", "pixar-walle",
  "pixar-viva", "pixar-carros", "pixar-inseto", "pixar-dinossauro", "pixar-luca", "pixar-elementos", "pixar-soul",
  "pixar-red", "pixar-irmaos",
] as const;

export const FILMES_DREAMWORKS = [
  "dw-shrek", "dw-dragao", "dw-kungfu", "dw-madagascar", "dw-croods", "dw-gato", "dw-trolls", "dw-megamente", "dw-robo",
] as const;

export type FilmeId = (typeof FILMES_PIXAR)[number] | (typeof FILMES_DREAMWORKS)[number];
