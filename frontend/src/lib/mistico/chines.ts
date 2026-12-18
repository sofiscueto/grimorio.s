/**
 * Astrologia chinesa: o animal vem do ano lunar (quem nasceu antes do Ano Novo Chinês é do ano anterior)
 * e o elemento vem do último dígito do ano lunar (0–1 Metal, 2–3 Água, 4–5 Madeira, 6–7 Fogo, 8–9 Terra).
 * Os textos foram escritos para o site.
 */

import type { DataNascimento } from "./data";

/**
 * Data do Ano Novo Chinês de 1900 a 2100, uma letra por ano: "a" = 21/jan, "b" = 22/jan … (até 20/fev).
 * Gerada com o calendário chinês do ICU e conferida com o cálculo das luas novas (Meeus) no horário da China;
 * onde os dois discordavam (1954, 2027 e 2030, luas novas perto da meia-noite) vale o cálculo astronômico.
 */
const ANO_NOVO =
  "k~si{oexmbuj}qfyncvlsh{pdxmcuj|qfyodvk~sgzpexmbui|qgyndwk}shzpexmatj|qgzncvk}rh{pexmti|qgzocuk~rh{pdwlbti}rfyncuk~sh{pewlbui|qfxncvk~shzodwlbuj|qfymcvl~shzodwmati|pfyncvk~rgzpdwmbti|qfynduj}rgzpewlat";

/** Dia e mês do Ano Novo Chinês de um ano (1900–2100). */
export function anoNovoChines(ano: number): { dia: number; mes: number } | null {
  const i = ano - 1900;
  if (i < 0 || i >= ANO_NOVO.length) return null;
  const d = new Date(Date.UTC(ano, 0, 21 + ANO_NOVO.charCodeAt(i) - 97));
  return { dia: d.getUTCDate(), mes: d.getUTCMonth() + 1 };
}

/** O ano lunar de uma data: antes do Ano Novo Chinês, ainda é o ano anterior. */
export function anoLunar(d: DataNascimento): number {
  const novo = anoNovoChines(d.ano);
  if (!novo) return d.ano;
  const antes = d.mes < novo.mes || (d.mes === novo.mes && d.dia < novo.dia);
  return antes ? d.ano - 1 : d.ano;
}

export interface Animal {
  key: string;
  name: string;
  color: string;
  /** Medalhão (public/images/mistico/chines); sem ele aparece a inicial do nome. */
  imagem?: string;
  palavras: string[];
  description: string;
}

/** Os 12 animais, a partir do Rato (anos lunares 1900, 1912… 1984, 1996, 2008, 2020). */
export const ANIMAIS: Animal[] = [
  { key: "rato", name: "Rato", color: "#6a6a7a", imagem: "/images/mistico/chines/rato.webp", palavras: ["Esperteza", "Charme", "Adaptação"], description: "Esperto, rápido e cheio de recursos. Percebe oportunidades antes de todo mundo, é ótimo de conversa e sempre encontra uma saída." },
  { key: "boi", name: "Boi", color: "#8a6a2a", imagem: "/images/mistico/chines/boi.webp", palavras: ["Paciência", "Força", "Confiança"], description: "Paciente, trabalhador e de palavra. Vai devagar, mas vai longe, e é a pessoa mais confiável que alguém pode ter por perto." },
  { key: "tigre", name: "Tigre", color: "#e08a1e", imagem: "/images/mistico/chines/tigre.webp", palavras: ["Coragem", "Paixão", "Independência"], description: "Corajoso, intenso e magnético. Ama desafios, defende o que acredita e não sabe viver pela metade." },
  { key: "coelho", name: "Coelho", color: "#e0a0c0", imagem: "/images/mistico/chines/coelho.webp", palavras: ["Gentileza", "Elegância", "Paz"], description: "Gentil, elegante e diplomático. Gosta de harmonia, de um lar bonito e de pessoas tranquilas, e tem uma intuição muito fina." },
  { key: "dragao", name: "Dragão", color: "#c0392b", imagem: "/images/mistico/chines/dragao.webp", palavras: ["Carisma", "Ambição", "Energia"], description: "Carismático, confiante e cheio de energia. Nasceu para coisas grandes, inspira quem está em volta e chama atenção sem esforço." },
  { key: "serpente", name: "Serpente", color: "#3f8f6a", imagem: "/images/mistico/chines/serpente.webp", palavras: ["Sabedoria", "Mistério", "Intuição"], description: "Sábia, misteriosa e elegante. Pensa antes de falar, enxerga longe e guarda os próprios segredos com charme." },
  { key: "cavalo", name: "Cavalo", color: "#a0522d", imagem: "/images/mistico/chines/cavalo.webp", palavras: ["Liberdade", "Entusiasmo", "Movimento"], description: "Livre, animado e cheio de energia. Ama viajar, conhecer gente e não suporta ficar parado, e contagia todo mundo com o seu entusiasmo." },
  { key: "cabra", name: "Cabra", color: "#8ac0a0", imagem: "/images/mistico/chines/cabra.webp", palavras: ["Criatividade", "Doçura", "Sensibilidade"], description: "Criativa, doce e sensível. Tem alma de artista, gosta de paz e beleza, e cuida das pessoas com muita delicadeza." },
  { key: "macaco", name: "Macaco", color: "#e0b020", imagem: "/images/mistico/chines/macaco.webp", palavras: ["Inteligência", "Humor", "Curiosidade"], description: "Inteligente, engraçado e curioso. Aprende tudo rápido, inventa soluções criativas e transforma qualquer problema numa brincadeira." },
  { key: "galo", name: "Galo", color: "#d9482b", imagem: "/images/mistico/chines/galo.webp", palavras: ["Sinceridade", "Organização", "Coragem"], description: "Sincero, organizado e trabalhador. Fala o que pensa, gosta de tudo bem feito e não tem medo de se mostrar." },
  { key: "cao", name: "Cão", color: "#5a6b8a", imagem: "/images/mistico/chines/cao.webp", palavras: ["Lealdade", "Justiça", "Proteção"], description: "Leal, honesto e protetor. Defende quem ama e quem é injustiçado, e é o amigo que fica do lado em qualquer situação." },
  { key: "porco", name: "Porco", color: "#e0608a", imagem: "/images/mistico/chines/porco.webp", palavras: ["Generosidade", "Alegria", "Bondade"], description: "Generoso, alegre e de coração aberto. Ama uma boa comida e boa companhia, e trata todo mundo com bondade." },
];

export interface Elemento {
  key: string;
  name: string;
  color: string;
  imagem?: string;
  description: string;
}

/** Os 5 elementos, pelo último dígito do ano lunar: 0–1 Metal, 2–3 Água, 4–5 Madeira, 6–7 Fogo, 8–9 Terra. */
export const ELEMENTOS: Elemento[] = [
  { key: "metal", name: "Metal", color: "#9aa0a8", imagem: "/images/mistico/chines/metal.webp", description: "Firmeza, determinação e senso de justiça. Decide rápido e não volta atrás." },
  { key: "agua", name: "Água", color: "#2f7fc0", imagem: "/images/mistico/chines/agua.webp", description: "Intuição, flexibilidade e empatia. Sente o que os outros sentem e contorna qualquer obstáculo." },
  { key: "madeira", name: "Madeira", color: "#3f9d4a", imagem: "/images/mistico/chines/madeira.webp", description: "Crescimento, generosidade e criatividade. Gosta de projetos que florescem com o tempo." },
  { key: "fogo", name: "Fogo", color: "#d9482b", imagem: "/images/mistico/chines/fogo.webp", description: "Paixão, energia e liderança. Intenso, caloroso e cheio de coragem." },
  { key: "terra", name: "Terra", color: "#a0782d", imagem: "/images/mistico/chines/terra.webp", description: "Estabilidade, paciência e bom senso. É o porto seguro de quem está em volta." },
];

export interface SignoChines {
  anoLunar: number;
  animal: Animal;
  elemento: Elemento;
  /** Ex.: "Cavalo de Fogo". */
  nome: string;
}

export function signoChines(d: DataNascimento): SignoChines {
  const ano = anoLunar(d);
  const animal = ANIMAIS[(((ano - 1900) % 12) + 12) % 12];
  const elemento = ELEMENTOS[Math.floor((ano % 10) / 2)];
  return { anoLunar: ano, animal, elemento, nome: `${animal.name} de ${elemento.name}` };
}
