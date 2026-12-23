/**
 * Base dos testes de Animações (onda 4): um teste por filme da Pixar e da DreamWorks, "Qual personagem de <filme>
 * você seria?". Todos usam o formato por perfil (perfil.ts), com as mesmas 18 perguntas (3 por traço) sobre o jeito de
 * quem responde, sem citar nenhum filme. Com 3 perguntas por traço, a média de cada traço chega exatamente a qualquer
 * valor inteiro de -2 a 2, então todo personagem pode sair.
 *
 * Cada personagem é escrito uma vez só com p(): o que aparece no teste e o que aparece na página do resultado.
 * Medalhão: public/images/testes/<id do teste>/<key>.webp (acrescente a key em `imagens` do filme ao salvar).
 */

import type { Categoria, Pergunta, TesteDef, TesteId } from "../comum";
import type { GuiaResultado } from "../../guia/testes";
import { calcularPerfilPorDirecao, montarPerfil, pergunta, type Perfil } from "../perfil";

export interface PersonagemAnimacao {
  key: string;
  name: string;
  cor: string;
  sub: string;
  perfil: Perfil;
  /** Pode ter marcas de gênero ({a}, [a|o|e]). */
  description: string;
  guia: GuiaResultado;
}

/** Um personagem. fortes e desafios numa string só, separados por "|". */
export const p = (
  key: string,
  name: string,
  cor: string,
  sub: string,
  perfil: Perfil,
  description: string,
  fortes: string,
  desafios: string,
  diaADia: string,
  historia: string,
): PersonagemAnimacao => ({ key, name, cor, sub, perfil, description, guia: { fortes: fortes.split("|"), desafios: desafios.split("|"), diaADia, historia } });

import type { Estudio } from "./lista";
export type { Estudio };

export interface Filme {
  id: TesteId;
  estudio: Estudio;
  /** Nome do filme como aparece no site. */
  filme: string;
  cor: string;
  descricao: string;
  personagens: PersonagemAnimacao[];
  /** Medalhões já salvos em public/images/testes/<id>/<key>.webp. */
  imagens: string[];
  /**
   * Recorte do personagem, em public/images/testes/<id>/personagens/<key>.webp: `true` = todos os de `imagens` têm;
   * uma lista = só esses. Opcional: filme sem recorte de todos mostra só os medalhões.
   */
  recortes?: boolean | string[];
  /** Recorte muito largo (um grupo, por exemplo): alarga a caixa dele para não ficar miúdo. Sem isto, 1. */
  escalas?: Record<string, number>;
}

export const AVISO_PIXAR = "Não tem relação com a Disney nem com a Pixar. Os personagens pertencem aos seus donos.";
export const AVISO_DREAMWORKS = "Não tem relação com a DreamWorks Animation. Os personagens pertencem aos seus donos.";

const PERGUNTAS: Pergunta[] = [
  pergunta("o1", "ousadia", "Um caminho desconhecido aparece no meio da viagem. Você…", [
    [-2, "Sigo pelo caminho que conheço."],
    [-1, "Olho o mapa e só entro se parecer seguro."],
    [1, "Entro, mas deixo um sinal para achar a volta."],
    [2, "Entro correndo. É assim que se acha coisa boa."],
  ]),
  pergunta("o2", "ousadia", "Te chamam para uma aventura sem data para voltar. Você…", [
    [-2, "Agradeço, mas fico. Gosto da minha rotina."],
    [-1, "Penso uns dias antes de responder."],
    [1, "Topo, depois de arrumar umas coisas."],
    [2, "Já estou com a mala na porta."],
  ]),
  pergunta("o3", "ousadia", "Algo deu muito errado e só um plano maluco pode salvar o dia. Você…", [
    [-2, "Procuro outro jeito, menos arriscado."],
    [-1, "Topo se alguém mais experiente for junto."],
    [1, "Topo e ajudo a deixar o plano menos maluco."],
    [2, "O plano maluco é meu."],
  ]),
  pergunta("s1", "social", "Numa festa cheia de gente que você não conhece, você…", [
    [-2, "Acho um canto tranquilo e espero a hora de ir."],
    [-1, "Converso com quem chegar perto."],
    [1, "Me apresento para algumas pessoas."],
    [2, "Saio de lá com amigos novos e o telefone de todo mundo."],
  ]),
  pergunta("s2", "social", "O seu jeito preferido de recarregar as energias é…", [
    [-2, "Sozinh{a}, em silêncio."],
    [-1, "Com uma pessoa só, bem próxima."],
    [1, "Com um grupo pequeno de amigos."],
    [2, "No meio de muita gente e muito barulho."],
  ]),
  pergunta("s3", "social", "Num grupo novo, você costuma…", [
    [-2, "Ficar quiet{a} até entender todo mundo."],
    [-1, "Falar pouco, mas na hora certa."],
    [1, "Puxar assunto logo de cara."],
    [2, "Virar o centro da conversa sem perceber."],
  ]),
  pergunta("c1", "coracao", "Para tomar uma decisão grande, você confia mais…", [
    [-2, "Na lógica, com prós e contras."],
    [-1, "Nos fatos, sem esquecer o que sente."],
    [1, "No que sente, sem esquecer os fatos."],
    [2, "No coração, sempre."],
  ]),
  pergunta("c2", "coracao", "Um filme triste chega na parte mais triste. Você…", [
    [-2, "Assisto tranquil{a}. É só um filme."],
    [-1, "Fico com um nó na garganta, mas seguro."],
    [1, "Choro um pouquinho."],
    [2, "Choro de soluçar e fico pensando nisso por dias."],
  ]),
  pergunta("c3", "coracao", "Um amigo pede um conselho difícil. Você…", [
    [-2, "Digo o que é mais lógico, mesmo que doa."],
    [-1, "Explico os prós e contras com cuidado."],
    [1, "Pergunto como ele se sente antes de opinar."],
    [2, "Abraço primeiro e falo depois."],
  ]),
  pergunta("r1", "ordem", "A sua mala de viagem é…", [
    [-2, "Feita em cinco minutos, com o que estiver na frente."],
    [-1, "Feita na véspera, meio na pressa."],
    [1, "Feita com uma lista."],
    [2, "Feita uma semana antes, com tudo separado em saquinhos."],
  ]),
  pergunta("r2", "ordem", "Você tem um projeto para entregar em uma semana. Você…", [
    [-2, "Faço na última noite. Funciona melhor sob pressão."],
    [-1, "Começo no meio da semana."],
    [1, "Divido em partes e faço um pouco por dia."],
    [2, "Faço um cronograma no primeiro dia e sigo à risca."],
  ]),
  pergunta("r3", "ordem", "O seu quarto, agora, está…", [
    [-2, "Num caos que só eu entendo."],
    [-1, "Meio bagunçado, mas dá para achar as coisas."],
    [1, "Arrumado, cada coisa no seu lugar."],
    [2, "Impecável e organizado por cor."],
  ]),
  pergunta("b1", "bondade", "Alguém que te tratou mal precisa de ajuda. Você…", [
    [-2, "Deixo a pessoa se virar."],
    [-1, "Ajudo, mas sem muita vontade."],
    [1, "Ajudo. Cada um tem seus dias."],
    [2, "Ajudo de coração e ainda viro amig{a} da pessoa."],
  ]),
  pergunta("b2", "bondade", "O seu time ganha um prêmio. Você…", [
    [-2, "Lembro a todos que a ideia foi minha."],
    [-1, "Fico com a minha parte e pronto."],
    [1, "Divido igual entre todos."],
    [2, "Dou o mérito para quem trabalhou nos bastidores."],
  ]),
  pergunta("b3", "bondade", "Para conseguir o que você quer, você…", [
    [-2, "Faço o que for preciso."],
    [-1, "Dou um jeitinho, se ninguém sair muito prejudicado."],
    [1, "Vou pelo caminho certo, mesmo que demore."],
    [2, "Abro mão se for prejudicar alguém."],
  ]),
  pergunta("l1", "lideranca", "O grupo precisa decidir o que fazer. Você…", [
    [-2, "Vou com o que a maioria quiser."],
    [-1, "Dou uma sugestão e deixo decidirem."],
    [1, "Organizo a votação e ajudo a decidir."],
    [2, "Decido e explico o plano."],
  ]),
  pergunta("l2", "lideranca", "Ninguém sabe o caminho. Você…", [
    [-2, "Sigo quem parece mais segur{a}."],
    [-1, "Ajudo quem está tentando achar."],
    [1, "Proponho um caminho."],
    [2, "Vou na frente e digo: me sigam."],
  ]),
  pergunta("l3", "lideranca", "Num time, você prefere ser…", [
    [-2, "Quem apoia de trás."],
    [-1, "O braço direito de quem lidera."],
    [1, "Quem organiza a parte prática."],
    [2, "O capitão."],
  ]),
];

/** As mesmas em todos os filmes: respondidas uma vez, podem ser aproveitadas nos outros (Pergunta.comum). */
export const PERGUNTAS_ANIMACAO: Pergunta[] = PERGUNTAS.map((q) => ({ ...q, comum: `animacao:${q.id}` }));

/** Monta o teste de um filme e as páginas dos resultados. */
export function montarFilme(f: Filme): { def: TesteDef; guia: Record<string, GuiaResultado> } {
  const imagens = new Set(f.imagens);
  const categorias: Categoria[] = f.personagens.map((x) => ({
    key: x.key,
    name: x.name,
    sub: x.sub,
    emoji: "",
    color: x.cor,
    imagem: imagens.has(x.key) ? `/images/testes/${f.id}/${x.key}.webp` : undefined,
    personagem: imagens.has(x.key) && (f.recortes === true || (Array.isArray(f.recortes) && f.recortes.includes(x.key))) ?`/images/testes/${f.id}/personagens/${x.key}.webp` : undefined,
    personagemEscala: f.escalas?.[x.key],
    description: x.description,
  }));
  const perfis = Object.fromEntries(f.personagens.map((x) => [x.key, x.perfil])) as Record<string, Perfil>;
  const guia = Object.fromEntries(f.personagens.map((x) => [x.key, x.guia])) as Record<string, GuiaResultado>;
  const def: TesteDef = {
    id: f.id,
    titulo: f.filme,
    // hífen que não quebra de linha (WALL-E)
    pergunta: `Qual personagem de ${f.filme.replace(/-/g, "\u2011")} você seria?`,
    descricao: f.descricao,
    emoji: "",
    cor: f.cor,
    formato: "categorias",
    grupo: "universo",
    usaGenero: true,
    categorias,
    aviso: f.estudio === "pixar" ? AVISO_PIXAR : AVISO_DREAMWORKS,
    montar: (rand) => montarPerfil(PERGUNTAS_ANIMACAO, rand),
    calcular: (escolhas, gender) => {
      const { result, second, scores } = calcularPerfilPorDirecao(escolhas, perfis);
      return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
    },
  };
  return { def, guia };
}

/** Os perfis de um filme (para conferir que nenhum se repete). */
export const perfisDoFilme = (f: Filme) => Object.fromEntries(f.personagens.map((x) => [x.key, x.perfil])) as Record<string, Perfil>;
