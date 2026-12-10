import type { Placement, Placements } from "@/types";

export const SIGNS = [
  "Áries",
  "Touro",
  "Gêmeos",
  "Câncer",
  "Leão",
  "Virgem",
  "Libra",
  "Escorpião",
  "Sagitário",
  "Capricórnio",
  "Aquário",
  "Peixes",
] as const;

/** U+FE0E pede a versão em texto do símbolo (sem virar emoji colorido no celular). */
export const SIGN_GLYPHS = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"].map((g) => g + "︎");

export type Element = "fogo" | "terra" | "ar" | "agua";
export const ELEMENTS: Element[] = ["fogo", "terra", "ar", "agua"];
export const ELEMENT_LABEL: Record<Element, string> = { fogo: "Fogo", terra: "Terra", ar: "Ar", agua: "Água" };

/** Áries é fogo, Touro terra, Gêmeos ar, Câncer água, e assim por diante. */
export const elementOf = (sign: number): Element => ELEMENTS[sign % 4];

/** Classes de cor por elemento (texto, fundo suave e anel). */
export const ELEMENT_TEXT: Record<Element, string> = {
  fogo: "text-fogo",
  terra: "text-terra",
  ar: "text-ar",
  agua: "text-agua",
};
export const ELEMENT_BG: Record<Element, string> = {
  fogo: "bg-fogo",
  terra: "bg-terra",
  ar: "bg-ar",
  agua: "bg-agua",
};

/** Fundo translúcido do elemento (classes escritas por extenso para o Tailwind encontrar). */
export const ELEMENT_SOFT: Record<Element, string> = {
  fogo: "bg-fogo/12",
  terra: "bg-terra/12",
  ar: "bg-ar/12",
  agua: "bg-agua/12",
};

export const POINTS = [
  { key: "sol", label: "Sol", glyph: "☉" },
  { key: "asc", label: "Ascendente", glyph: "AC" },
  { key: "lua", label: "Lua", glyph: "☽" },
  { key: "mercurio", label: "Mercúrio", glyph: "☿" },
  { key: "venus", label: "Vênus", glyph: "♀" },
  { key: "marte", label: "Marte", glyph: "♂" },
  { key: "jupiter", label: "Júpiter", glyph: "♃" },
  { key: "saturno", label: "Saturno", glyph: "♄" },
  { key: "urano", label: "Urano", glyph: "♅" },
  { key: "netuno", label: "Netuno", glyph: "♆" },
  { key: "plutao", label: "Plutão", glyph: "♇" },
  { key: "quiron", label: "Quíron", glyph: "⚷" },
  { key: "lilith", label: "Lilith", glyph: "⚸" },
  { key: "nodo", label: "Nodo Norte", glyph: "☊" },
  { key: "fortuna", label: "Parte da Fortuna", glyph: "⊗" },
  { key: "mc", label: "Meio do Céu", glyph: "MC" },
] as const;

export type PointKey = (typeof POINTS)[number]["key"];

/** Astros com ilustração em /images/astros/<key>.webp; os outros mostram o símbolo. */
// Ao trocar uma imagem, use um nome de arquivo novo: o navegador guarda a antiga por horas.
const POINT_IMAGES: Record<string, string> = {
  sol: "sol-real", asc: "asc-real", lua: "lua-real", mercurio: "mercurio-real", venus: "venus-real", marte: "marte-real",
  jupiter: "jupiter-real", saturno: "saturno-real", urano: "urano-real", netuno: "netuno-real", plutao: "plutao-real",
  quiron: "quiron-real", lilith: "lilith-real", nodo: "nodo-real", fortuna: "fortuna-real", mc: "mc-real",
};
export const pointImage = (key: string): string | null => (POINT_IMAGES[key] ? `/images/astros/${POINT_IMAGES[key]}.webp` : null);
export const POINT_BY_KEY = Object.fromEntries(POINTS.map((p) => [p.key, p])) as Record<
  PointKey,
  (typeof POINTS)[number]
>;

export const BIG_THREE: { key: PointKey; hint: string }[] = [
  { key: "sol", hint: "essência" },
  { key: "asc", hint: "como chega" },
  { key: "lua", hint: "emoções" },
];

/** Grupos da seção "Todas as posições" (Sol, Ascendente e Lua já aparecem no topo). */
export const POSITION_GROUPS: { title: string; hint: string; keys: PointKey[] }[] = [
  { title: "Planetas pessoais", hint: "jeito de pensar, amar e agir", keys: ["mercurio", "venus", "marte"] },
  {
    title: "Sociais e geracionais",
    hint: "crescimento, limites e a geração",
    keys: ["jupiter", "saturno", "urano", "netuno", "plutao"],
  },
  { title: "Pontos sensíveis", hint: "feridas, desejos e caminho", keys: ["quiron", "lilith", "nodo", "fortuna", "mc"] },
];

export function hasPlacement(p: Placement | undefined): p is Placement {
  return !!p && Number.isInteger(p.sign) && p.sign >= 0 && p.sign <= 11;
}

export function formatDegree(p: Placement) {
  return p.degree != null ? `${String(p.degree).padStart(2, "0")}°` : "";
}

export function formatPlacement(p: Placement | undefined) {
  if (!hasPlacement(p)) return "—";
  return [formatDegree(p), SIGNS[p.sign]].filter(Boolean).join(" ");
}

/** Longitude eclíptica (0–360) do ponto, ou null se não houver posição. */
export function longitude(p: Placement | undefined): number | null {
  return hasPlacement(p) ? p.sign * 30 + (p.degree ?? 0) : null;
}

/** Quantos planetas (e o Ascendente) caem em cada elemento. */
export function elementBalance(placements: Placements): Record<Element, number> {
  const keys: PointKey[] = ["sol", "lua", "asc", "mercurio", "venus", "marte", "jupiter", "saturno", "urano", "netuno", "plutao"];
  const out: Record<Element, number> = { fogo: 0, terra: 0, ar: 0, agua: 0 };
  for (const k of keys) {
    const p = placements[k];
    if (hasPlacement(p)) out[elementOf(p.sign)]++;
  }
  return out;
}
