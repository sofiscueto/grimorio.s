/**
 * "Qual é o seu time?" de futebol: sem perguntas, a pessoa escolhe o time do coração (formato de escolha direta).
 * Os 20 clubes da Série A de 2026. Time que não está na lista, a pessoa adiciona (nome e brasão sem fundo): depois
 * de aprovado, ele aparece para todo mundo. O resultado de um time adicionado fica como "outro" (ver escolha.ts).
 * Os brasões dos 20 ficam em public/images/testes/futebol/<key>.webp (sem fundo).
 */

import type { Categoria, TesteDef } from "./comum";
import { OUTRO, calcularEscolha, montarEscolha } from "./escolha";

/** Brasões sem fundo já salvos em public/images/testes/futebol/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([
  "athletico", "atletico", "bahia", "botafogo", "bragantino", "chapecoense", "corinthians", "coritiba", "cruzeiro", "flamengo", "fluminense", "gremio", "internacional", "mirassol", "palmeiras", "remo", "santos", "saopaulo", "vasco", "vitoria",
]);

const time = (key: string, name: string, sigla: string, sub: string, color: string, description: string): Categoria => ({
  key,
  name,
  sigla,
  sub,
  emoji: "",
  color,
  description,
  imagem: IMAGENS.has(key) ? `/images/testes/futebol/${key}.webp` : undefined,
  brasao: IMAGENS.has(key),
});

export const FUTEBOL_CATEGORIAS: Categoria[] = [
  time("flamengo", "Flamengo", "FLA", "Rio de Janeiro · Mengão", "#d61a2a", "Rubro-negro do Rio de Janeiro, dono de uma das maiores torcidas do Brasil."),
  time("fluminense", "Fluminense", "FLU", "Rio de Janeiro · Tricolor das Laranjeiras", "#9b2c4f", "O tricolor carioca, de grená, verde e branco."),
  time("botafogo", "Botafogo", "BOT", "Rio de Janeiro · Fogão", "#c9c9c9", "O alvinegro carioca da Estrela Solitária."),
  time("vasco", "Vasco da Gama", "VAS", "Rio de Janeiro · Gigante da Colina", "#b8b8b8", "O cruzmaltino de São Januário."),
  time("corinthians", "Corinthians", "COR", "São Paulo · Timão", "#e6e6e6", "O alvinegro do Parque São Jorge e da Fiel torcida."),
  time("palmeiras", "Palmeiras", "PAL", "São Paulo · Verdão", "#1f8a4c", "O alviverde paulistano."),
  time("saopaulo", "São Paulo", "SAO", "São Paulo · Tricolor Paulista", "#d6262b", "O tricolor do Morumbi."),
  time("santos", "Santos", "SAN", "Santos · Peixe", "#f0f0f0", "O alvinegro praiano da Vila Belmiro."),
  time("bragantino", "Red Bull Bragantino", "RBB", "Bragança Paulista · Massa Bruta", "#e0283a", "O time de Bragança Paulista."),
  time("mirassol", "Mirassol", "MIR", "Mirassol · Leão", "#f2c500", "O Leão do interior paulista, de amarelo e verde."),
  time("atletico", "Atlético-MG", "CAM", "Belo Horizonte · Galo", "#bdbdbd", "O alvinegro mineiro."),
  time("cruzeiro", "Cruzeiro", "CRU", "Belo Horizonte · Raposa", "#3a6fd0", "O celeste mineiro, da Raposa."),
  time("gremio", "Grêmio", "GRE", "Porto Alegre · Imortal Tricolor", "#1a8fd0", "O tricolor gaúcho."),
  time("internacional", "Internacional", "INT", "Porto Alegre · Colorado", "#e30613", "O colorado gaúcho, do Beira-Rio."),
  time("athletico", "Athletico-PR", "CAP", "Curitiba · Furacão", "#d01a2a", "O rubro-negro paranaense."),
  time("coritiba", "Coritiba", "CFC", "Curitiba · Coxa", "#1f9a5a", "O alviverde paranaense, o Coxa."),
  time("chapecoense", "Chapecoense", "CHA", "Chapecó · Chape", "#1fae4a", "O verdão do oeste catarinense."),
  time("bahia", "Bahia", "BAH", "Salvador · Esquadrão de Aço", "#2f6fd0", "O tricolor baiano."),
  time("vitoria", "Vitória", "VIT", "Salvador · Leão da Barra", "#e2231a", "O rubro-negro baiano."),
  time("remo", "Remo", "REM", "Belém · Leão Azul", "#2f5fbf", "O azulino do Pará."),
  time(OUTRO, "Outro time", "?", "O time do seu coração", "#8a9a6a", "Time de outra série, de outro estado ou de outro país: o que vale é o coração."),
];

export const FUTEBOL: TesteDef = {
  id: "futebol",
  titulo: "Time de futebol",
  pergunta: "Qual é o seu time do coração?",
  descricao: "Escolha o seu time e veja para quem torce cada um dos seus amigos.",
  emoji: "",
  cor: "#2f8a3a",
  formato: "categorias",
  grupo: "esportes",
  escolha: { botao: "Escolher o time", refazer: "Trocar de time", times: "futebol" },
  categorias: FUTEBOL_CATEGORIAS,
  aviso: "Não tem relação com nenhum clube. Os nomes, escudos e cores pertencem aos seus donos; aqui é só brincadeira entre amigos.",
  montar: () => montarEscolha(FUTEBOL_CATEGORIAS, "Qual é o seu time do coração?"),
  calcular: (escolhas) => calcularEscolha(escolhas),
};
