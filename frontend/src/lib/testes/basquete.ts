/**
 * "Qual é o seu time da NBA?": sem perguntas, a pessoa escolhe o time (formato de escolha direta).
 * Os 30 times da liga, das duas conferências. Sem escudos: cada time aparece com a sua cor e a sigla.
 */

import type { Categoria, TesteDef } from "./comum";
import { calcularEscolha, montarEscolha } from "./escolha";

/** Ilustrações já salvas em public/images/testes/basquete/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);

const time = (key: string, name: string, sigla: string, sub: string, color: string): Categoria => ({
  key,
  name,
  sigla,
  sub,
  emoji: "",
  color,
  description: `${sub.split(" · ")[1]}, ${sub.split(" · ")[0]}.`,
  imagem: IMAGENS.has(key) ? `/images/testes/basquete/${key}.webp` : undefined,
});

const L = "Conferência Leste", O = "Conferência Oeste";

export const BASQUETE_CATEGORIAS: Categoria[] = [
  // Leste
  time("hawks", "Atlanta Hawks", "ATL", `${L} · Atlanta`, "#e03a3e"),
  time("celtics", "Boston Celtics", "BOS", `${L} · Boston`, "#1f9a54"),
  time("nets", "Brooklyn Nets", "BKN", `${L} · Nova York (Brooklyn)`, "#d0d0d0"),
  time("hornets", "Charlotte Hornets", "CHA", `${L} · Charlotte`, "#1fa3b5"),
  time("bulls", "Chicago Bulls", "CHI", `${L} · Chicago`, "#ce1141"),
  time("cavaliers", "Cleveland Cavaliers", "CLE", `${L} · Cleveland`, "#a8325a"),
  time("pistons", "Detroit Pistons", "DET", `${L} · Detroit`, "#d0283e"),
  time("pacers", "Indiana Pacers", "IND", `${L} · Indianápolis`, "#fdbb30"),
  time("heat", "Miami Heat", "MIA", `${L} · Miami`, "#c8102e"),
  time("bucks", "Milwaukee Bucks", "MIL", `${L} · Milwaukee`, "#3a8a4a"),
  time("knicks", "New York Knicks", "NYK", `${L} · Nova York`, "#f58426"),
  time("magic", "Orlando Magic", "ORL", `${L} · Orlando`, "#2f7fd0"),
  time("sixers", "Philadelphia 76ers", "PHI", `${L} · Filadélfia`, "#2f6fd0"),
  time("raptors", "Toronto Raptors", "TOR", `${L} · Toronto`, "#ce1141"),
  time("wizards", "Washington Wizards", "WAS", `${L} · Washington`, "#e31837"),
  // Oeste
  time("mavericks", "Dallas Mavericks", "DAL", `${O} · Dallas`, "#2f7fd0"),
  time("nuggets", "Denver Nuggets", "DEN", `${O} · Denver`, "#fec524"),
  time("warriors", "Golden State Warriors", "GSW", `${O} · São Francisco`, "#ffc72c"),
  time("rockets", "Houston Rockets", "HOU", `${O} · Houston`, "#ce1141"),
  time("clippers", "Los Angeles Clippers", "LAC", `${O} · Los Angeles`, "#2f6fd0"),
  time("lakers", "Los Angeles Lakers", "LAL", `${O} · Los Angeles`, "#a06ad0"),
  time("grizzlies", "Memphis Grizzlies", "MEM", `${O} · Memphis`, "#7d9bc1"),
  time("timberwolves", "Minnesota Timberwolves", "MIN", `${O} · Minneapolis`, "#3a8fc0"),
  time("pelicans", "New Orleans Pelicans", "NOP", `${O} · Nova Orleans`, "#c8a36a"),
  time("thunder", "Oklahoma City Thunder", "OKC", `${O} · Oklahoma City`, "#2f8fe0"),
  time("suns", "Phoenix Suns", "PHX", `${O} · Phoenix`, "#e56020"),
  time("blazers", "Portland Trail Blazers", "POR", `${O} · Portland`, "#e03a3e"),
  time("kings", "Sacramento Kings", "SAC", `${O} · Sacramento`, "#8a5ac0"),
  time("spurs", "San Antonio Spurs", "SAS", `${O} · San Antonio`, "#c4ced4"),
  time("jazz", "Utah Jazz", "UTA", `${O} · Salt Lake City`, "#7a5ac0"),
];

export const BASQUETE: TesteDef = {
  id: "basquete",
  titulo: "Time da NBA",
  pergunta: "Qual é o seu time da NBA?",
  descricao: "Escolha o seu time e veja para quem torce cada pessoa da turma.",
  emoji: "",
  cor: "#d9581f",
  formato: "categorias",
  grupo: "esportes",
  escolha: { botao: "Escolher o time", refazer: "Trocar de time" },
  categorias: BASQUETE_CATEGORIAS,
  aviso: "Não tem relação com a NBA nem com nenhum time. Os nomes, escudos e cores pertencem aos seus donos; aqui é só brincadeira entre amigos.",
  montar: () => montarEscolha(BASQUETE_CATEGORIAS, "Qual é o seu time da NBA?"),
  calcular: (escolhas) => calcularEscolha(escolhas),
};
