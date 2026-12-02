/** Signos na ordem do zodíaco: o índice (0–11) é o que fica salvo no banco. */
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

/** Pontos do mapa aceitos, na ordem em que aparecem na tela. */
export const POINTS = [
  { key: "sol", label: "Sol" },
  { key: "asc", label: "Ascendente" },
  { key: "lua", label: "Lua" },
  { key: "mercurio", label: "Mercúrio" },
  { key: "venus", label: "Vênus" },
  { key: "marte", label: "Marte" },
  { key: "jupiter", label: "Júpiter" },
  { key: "saturno", label: "Saturno" },
  { key: "urano", label: "Urano" },
  { key: "netuno", label: "Netuno" },
  { key: "plutao", label: "Plutão" },
  { key: "quiron", label: "Quíron" },
  { key: "lilith", label: "Lilith" },
  { key: "nodo", label: "Nodo Norte" },
  { key: "fortuna", label: "Parte da Fortuna" },
  { key: "mc", label: "Meio do Céu" },
] as const;

export type PointKey = (typeof POINTS)[number]["key"];
export const POINT_KEYS = POINTS.map((p) => p.key) as [PointKey, ...PointKey[]];

/** Normaliza para comparar nomes de signos vindos do Claude ("Escorpiao" = "Escorpião"). */
export function normalize(text: string) {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

export function signIndex(name: string): number {
  const target = normalize(name);
  return SIGNS.findIndex((s) => normalize(s) === target);
}
