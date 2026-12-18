/**
 * Teste "Qual personagem de Harry Potter você seria?" (onda 4). Formato "categorias", por perfil (ver perfil.ts).
 * Os personagens estão em hp/personagens-*.ts, escritos com r() de hp/base.ts. As 24 perguntas (4 por traço) falam do
 * jeito de quem responde, num clima de escola de magia, sem nada que entregue um personagem.
 */

import type { Pergunta, TesteDef } from "./comum";
import { calcularPerfilPorDirecao, montarPerfil, pergunta } from "./perfil";
import { montarResultados } from "./hp/base";
import { TRIO_E_AMIGOS } from "./hp/personagens-1";
import { POTTER, SONSERINA, WEASLEY } from "./hp/personagens-2";
import { ORDEM, PROFESSORES } from "./hp/personagens-3";
import { SERES, VILOES } from "./hp/personagens-4";
import { MUNDO_BRUXO, TROUXAS } from "./hp/personagens-5";
import { ANIMAIS_FANTASTICOS, CRIANCA_AMALDICOADA } from "./hp/personagens-6";
import { LEGACY, MYSTERY } from "./hp/personagens-7";
import { FAMILIA_ESTENDIDA } from "./hp/personagens-8";

/**
 * Medalhões já salvos em public/images/testes/hp-personagem/<key>.webp. Ao salvar um novo, acrescente aqui.
 * Voldemort tem duas fotos: acrescente "voldemort-antes" e "voldemort-depois" (aparecem lado a lado no resultado).
 */
const IMAGENS = new Set<string>([
  "alicia", "angelina", "anthony", "cedric", "cho", "colin", "cormac", "dean", "demelza", "dennis", "draco",
  "ernie", "fred", "george", "ginny", "hannah", "harry", "hermione", "justin", "katie", "lavender", "lee",
  "luna", "marietta", "michael", "neville", "oliver", "padma", "parvati", "romilda", "ron", "seamus", "susan",
  "terry", "zacharias",
]);

export const HP_PERSONAGENS = [
  ...TRIO_E_AMIGOS,
  ...SONSERINA,
  ...WEASLEY,
  ...POTTER,
  ...ORDEM,
  ...PROFESSORES,
  ...SERES,
  ...VILOES,
  ...MUNDO_BRUXO,
  ...TROUXAS,
  ...ANIMAIS_FANTASTICOS,
  ...CRIANCA_AMALDICOADA,
  ...LEGACY,
  ...MYSTERY,
  ...FAMILIA_ESTENDIDA,
];

const { categorias, perfis, guia } = montarResultados(HP_PERSONAGENS, "hp-personagem", IMAGENS);
export const HP_PERSONAGEM_PERFIS = perfis;
export const GUIA_HP_PERSONAGEM = guia;

export const HP_PERSONAGEM_PERGUNTAS: Pergunta[] = [
  pergunta("o1", "ousadia", "Uma porta trancada no fim de um corredor proibido. Você…", [
    [-2, "Dou meia-volta. Proibido é proibido."],
    [-1, "Fico curios{a}, mas deixo para lá."],
    [1, "Volto outro dia, com um plano."],
    [2, "Abro agora mesmo, nem que seja no grampo."],
  ]),
  pergunta("o2", "ousadia", "Aparece a chance de testar um feitiço que ninguém da sua idade conseguiu. Você…", [
    [-2, "Espero estar bem preparad{a}, mesmo que leve anos."],
    [-1, "Peço para alguém mais experiente acompanhar."],
    [1, "Tento, com cuidado."],
    [2, "Tento na hora. Se der errado, vira história."],
  ]),
  pergunta("o3", "ousadia", "Um amigo some no meio da floresta à noite. Você…", [
    [-2, "Corro chamar um adulto e espero com ele."],
    [-1, "Aviso alguém e vou junto com mais gente."],
    [1, "Pego uma luz e vou atrás, avisando antes."],
    [2, "Entro na floresta sem pensar duas vezes."],
  ]),
  pergunta("o4", "ousadia", "Um jogo bem arriscado, com prêmio alto. Você…", [
    [-2, "Assisto de longe."],
    [-1, "Só entro se a chance for boa."],
    [1, "Entro, mas sei a hora de parar."],
    [2, "Entro com tudo. O frio na barriga é a melhor parte."],
  ]),
  pergunta("s1", "social", "Primeira noite no castelo, mesa cheia de gente nova. Você…", [
    [-2, "Como em silêncio e observo todo mundo."],
    [-1, "Converso com quem senta do meu lado."],
    [1, "Puxo assunto com metade da mesa."],
    [2, "Até o fim da noite já conheço todo mundo pelo nome."],
  ]),
  pergunta("s2", "social", "Um dia livre, sem aula. O que você faz?", [
    [-2, "Fico num canto quieto com um livro ou um projeto."],
    [-1, "Passo o dia com uma ou duas pessoas próximas."],
    [1, "Junto um grupo para dar uma volta."],
    [2, "Organizo alguma coisa para todo mundo ir."],
  ]),
  pergunta("s3", "social", "Tem festa na sala comunal. Você…", [
    [-2, "Subo para o quarto mais cedo."],
    [-1, "Fico um pouco e saio de fininho."],
    [1, "Fico até o fim, conversando."],
    [2, "Sou quem anima a festa."],
  ]),
  pergunta("s4", "social", "Quando você conta uma novidade, como costuma ser?", [
    [-2, "Guardo para mim por um bom tempo."],
    [-1, "Conto só para quem é de confiança."],
    [1, "Conto para os amigos logo que posso."],
    [2, "O castelo inteiro fica sabendo no mesmo dia."],
  ]),
  pergunta("c1", "coracao", "Na hora de uma escolha difícil, você ouve mais…", [
    [-2, "A lógica, sempre."],
    [-1, "Os fatos, com um pouco de intuição."],
    [1, "O que sinto, sem ignorar os fatos."],
    [2, "O coração, sem pensar duas vezes."],
  ]),
  pergunta("c2", "coracao", "Uma carta chega trazendo uma notícia triste. Você…", [
    [-2, "Guardo a carta e sigo o dia, resolvendo o que dá."],
    [-1, "Penso com calma no que fazer."],
    [1, "Preciso de um tempo para sentir."],
    [2, "Choro, desabafo e escrevo de volta na hora."],
  ]),
  pergunta("c3", "coracao", "Alguém próximo está magoado com você. Você…", [
    [-2, "Explico meus motivos de um jeito lógico."],
    [-1, "Espero a poeira baixar para conversar."],
    [1, "Procuro a pessoa para entender como ela se sente."],
    [2, "Não consigo dormir enquanto não resolvermos."],
  ]),
  pergunta("c4", "coracao", "O que mais te prende numa boa história?", [
    [-2, "Um mistério bem amarrado."],
    [-1, "Um plano esperto."],
    [1, "As amizades entre os personagens."],
    [2, "As emoções e as despedidas."],
  ]),
  pergunta("r1", "ordem", "Semana de provas finais. Você…", [
    [-2, "Estudo na véspera, no embalo."],
    [-1, "Estudo quando bate a vontade."],
    [1, "Faço um cronograma e quase sempre sigo."],
    [2, "Tenho resumos coloridos desde o primeiro dia de aula."],
  ]),
  pergunta("r2", "ordem", "Como está o seu malão agora?", [
    [-2, "Um caos. Mas eu acho tudo."],
    [-1, "Meio bagunçado."],
    [1, "Arrumado, quase sempre."],
    [2, "Cada coisa no seu lugar, com etiqueta."],
  ]),
  pergunta("r3", "ordem", "Uma regra da escola parece sem sentido. Você…", [
    [-2, "Ignoro. Regra sem sentido não vale."],
    [-1, "Quebro quando ninguém está olhando."],
    [1, "Sigo, mas questiono."],
    [2, "Sigo. Deve ter um motivo."],
  ]),
  pergunta("r4", "ordem", "Uma viagem de fim de semana para o vilarejo. Você…", [
    [-2, "Vou sem plano nenhum e vejo o que acontece."],
    [-1, "Tenho uma ideia vaga do que quero ver."],
    [1, "Faço uma lista do que quero fazer."],
    [2, "Tenho roteiro com horário para cada loja."],
  ]),
  pergunta("b1", "bondade", "Um colega novo está sozinho no canto, sem conhecer ninguém. Você…", [
    [-2, "Não é problema meu."],
    [-1, "Dou um oi rápido e sigo."],
    [1, "Chamo para sentar com a gente."],
    [2, "Viro guia dele até ele se sentir em casa."],
  ]),
  pergunta("b2", "bondade", "Você ganha um prêmio em ouro. O que faz?", [
    [-2, "Guardo tudo para os meus planos."],
    [-1, "Gasto comigo e dou um presente para alguém."],
    [1, "Divido com os amigos."],
    [2, "Dou para quem precisa mais do que eu."],
  ]),
  pergunta("b3", "bondade", "Para vencer uma disputa importante, seria preciso passar alguém para trás. Você…", [
    [-2, "Vencer é o que importa."],
    [-1, "Fico em dúvida, mas talvez faça."],
    [1, "Procuro outro jeito de vencer."],
    [2, "Prefiro perder a fazer isso."],
  ]),
  pergunta("b4", "bondade", "Uma criatura ferida aparece no seu caminho. Você…", [
    [-2, "Sigo em frente. Pode ser perigoso."],
    [-1, "Aviso alguém que saiba cuidar."],
    [1, "Tento ajudar, com cuidado."],
    [2, "Levo para o quarto e cuido dela escondid{a}."],
  ]),
  pergunta("l1", "lideranca", "Numa equipe de projeto, você é quem…", [
    [-2, "Faz a parte que pedirem."],
    [-1, "Ajuda e dá ideias quando perguntam."],
    [1, "Organiza as tarefas."],
    [2, "Decide o rumo e puxa todo mundo."],
  ]),
  pergunta("l2", "lideranca", "Vão escolher um capitão para o time. Você…", [
    [-2, "Torço para não ser eu."],
    [-1, "Voto em alguém que eu admiro."],
    [1, "Aceito se me escolherem."],
    [2, "Me candidato na hora."],
  ]),
  pergunta("l3", "lideranca", "A luz apagou no meio do caminho e todos se assustaram. Você…", [
    [-2, "Fico perto de quem parece saber o caminho."],
    [-1, "Dou uma sugestão baixinho."],
    [1, "Acalmo todo mundo e proponho um plano."],
    [2, "Assumo o comando e vou na frente."],
  ]),
  pergunta("l4", "lideranca", "Alguém precisa falar com o diretor sobre um problema sério. Você…", [
    [-2, "Deixo para quem tem mais coragem."],
    [-1, "Vou junto, mas não falo."],
    [1, "Vou e explico a situação."],
    [2, "Vou sozinh{a} e saio com a solução."],
  ]),
];

export const HP_PERSONAGEM: TesteDef = {
  id: "hp-personagem",
  titulo: "Personagem de Harry Potter",
  pergunta: "Qual personagem de Harry Potter você seria?",
  descricao:
    "Mais de trezentos personagens, dos livros e filmes até Animais Fantásticos, A Criança Amaldiçoada e os jogos: descubra quem você seria no mundo bruxo.",
  emoji: "",
  cor: "#d9b24a",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias,
  tresMelhores: true,
  aviso:
    "Não tem relação com a Warner Bros., com J.K. Rowling nem com os jogos. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarPerfil(HP_PERSONAGEM_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularPerfilPorDirecao(escolhas, perfis);
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
