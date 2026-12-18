/**
 * Teste "Qual família bruxa você seria?" (onda 4). Mesmo formato por perfil do teste de personagem (ver perfil.ts).
 * As famílias estão em hp/familias.ts. As 24 perguntas (4 por traço) falam de casa e de família, sem citar nenhuma.
 */

import type { Pergunta, TesteDef } from "./comum";
import { calcularPerfilPorDirecao, montarPerfil, pergunta } from "./perfil";
import { montarResultados } from "./hp/base";
import { FAMILIAS } from "./hp/familias";

/** Brasões de família já salvos em public/images/testes/hp-familia/<key>.webp. Ao salvar um novo, acrescente aqui. */
const IMAGENS = new Set<string>([
  "abbott", "black", "bones", "carrow", "chang", "crabbe-goyle", "creevey", "crouch", "delacour", "diggory",
  "dumbledore", "dursley", "flamel", "gaunt", "goldstein", "granger", "greengrass", "grindelwald", "kowalski",
  "lestrange", "longbottom", "lovegood", "lupin-tonks", "macmillan", "malfoy", "nott", "parkinson", "patil",
  "peverell", "potter", "prewett", "riddle", "rosier", "sallow", "scamander", "shacklebolt", "slughorn",
  "weasley", "wood", "zabini",
]);

export const HP_FAMILIAS = FAMILIAS;

const { categorias, perfis, guia } = montarResultados(FAMILIAS, "hp-familia", IMAGENS);
export const HP_FAMILIA_PERFIS = perfis;
export const GUIA_HP_FAMILIA = guia;

export const HP_FAMILIA_PERGUNTAS: Pergunta[] = [
  pergunta("o1", "ousadia", "Férias em família. O plano ideal é…", [
    [-2, "Voltar para o mesmo lugar de sempre, que a gente já conhece."],
    [-1, "Um lugar novo, mas com tudo reservado antes."],
    [1, "Pegar a estrada e decidir o resto no caminho."],
    [2, "Um lugar que ninguém da família nunca teve coragem de ir."],
  ]),
  pergunta("o2", "ousadia", "Alguém da sua casa quer largar tudo para seguir um sonho arriscado. A família…", [
    [-2, "Tenta convencer a pessoa a desistir."],
    [-1, "Apoia, mas pede um plano B."],
    [1, "Apoia e ajuda a pensar no caminho."],
    [2, "Faz festa e vai junto se precisar."],
  ]),
  pergunta("o3", "ousadia", "Um barulho estranho no sótão no meio da noite. Na sua casa…", [
    [-2, "Ninguém sobe. Amanhã a gente vê."],
    [-1, "Alguém chama ajuda antes de subir."],
    [1, "Sobem dois, com uma lanterna."],
    [2, "Todo mundo corre para ver o que é."],
  ]),
  pergunta("o4", "ousadia", "As regras da sua casa sobre aventura são…", [
    [-2, "Segurança primeiro, sempre."],
    [-1, "Pode, desde que avise antes."],
    [1, "Vá, mas volte inteir{a}."],
    [2, "Que regras?"],
  ]),
  pergunta("s1", "social", "Num domingo qualquer, a sua casa está…", [
    [-2, "Em silêncio, cada um no seu canto."],
    [-1, "Só com a família de sempre."],
    [1, "Com uns amigos aparecendo para o almoço."],
    [2, "Lotada de parentes, vizinhos e quem mais chegar."],
  ]),
  pergunta("s2", "social", "O aniversário de alguém da família é comemorado com…", [
    [-2, "Um jantar só entre os mais próximos."],
    [-1, "Um bolo e poucos convidados."],
    [1, "Uma festa com os amigos de todo mundo."],
    [2, "Uma festa que a rua inteira fica sabendo."],
  ]),
  pergunta("s3", "social", "Chega uma visita sem avisar. Na sua casa…", [
    [-2, "Fingimos que não tem ninguém."],
    [-1, "Recebemos, mas sem muita conversa."],
    [1, "Recebemos com café e bolo."],
    [2, "A visita só vai embora depois do jantar."],
  ]),
  pergunta("s4", "social", "O grupo de mensagens da família é…", [
    [-2, "Não existe. A gente se fala quando precisa."],
    [-1, "Só para avisos importantes."],
    [1, "Tem foto, piada e bom-dia todo dia."],
    [2, "Nunca para. Tem até dois grupos."],
  ]),
  pergunta("c1", "coracao", "Na sua família, as decisões importantes são tomadas…", [
    [-2, "Com números, prós e contras no papel."],
    [-1, "Pensando bem, mas ouvindo o que cada um sente."],
    [1, "Pelo que parece certo no coração."],
    [2, "No calor da hora, com todo mundo falando ao mesmo tempo."],
  ]),
  pergunta("c2", "coracao", "Quando alguém da família está triste…", [
    [-2, "Damos espaço. Cada um resolve o seu."],
    [-1, "Perguntamos se precisa de algo."],
    [1, "Sentamos junto e ouvimos."],
    [2, "Viramos a casa do avesso até a pessoa sorrir."],
  ]),
  pergunta("c3", "coracao", "Uma briga em família costuma terminar…", [
    [-2, "Com um acordo frio e ninguém tocando mais no assunto."],
    [-1, "Com uma conversa calma no dia seguinte."],
    [1, "Com um abraço meio sem graça."],
    [2, "Com choro, gritos e todo mundo se abraçando no fim."],
  ]),
  pergunta("c4", "coracao", "O jeito de dizer \"eu te amo\" na sua casa é…", [
    [-2, "Cumprindo com o que é preciso. Não precisa falar."],
    [-1, "Num gesto prático, como deixar o jantar pronto."],
    [1, "Num bilhete ou num presente pensado."],
    [2, "Falando e abraçando, várias vezes por dia."],
  ]),
  pergunta("r1", "ordem", "A sua casa, num dia normal, está…", [
    [-2, "Uma bagunça feliz. Ninguém acha nada."],
    [-1, "Meio bagunçada, mas a gente se entende."],
    [1, "Arrumada, cada coisa no seu lugar."],
    [2, "Impecável. Até as almofadas têm posição certa."],
  ]),
  pergunta("r2", "ordem", "Os horários da família são…", [
    [-2, "Cada um come quando tem fome."],
    [-1, "Tem horário, mas ninguém liga muito."],
    [1, "Jantar em família, quase todo dia na mesma hora."],
    [2, "Tudo com hora marcada, até o chá da tarde."],
  ]),
  pergunta("r3", "ordem", "Uma tradição de família é…", [
    [-2, "Não ter tradição. Cada ano é diferente."],
    [-1, "Uma ou outra, quando dá."],
    [1, "Algumas datas que ninguém perde."],
    [2, "Sagrada. Passa de geração em geração do mesmo jeito."],
  ]),
  pergunta("r4", "ordem", "Uma mudança de casa na sua família seria…", [
    [-2, "Caixas abertas por meses, tudo improvisado."],
    [-1, "Feita aos poucos, sem muita pressa."],
    [1, "Organizada, com lista do que vai em cada caixa."],
    [2, "Planejada nos mínimos detalhes, com etiqueta e planilha."],
  ]),
  pergunta("b1", "bondade", "Alguém sem ter para onde ir bate na porta. A família…", [
    [-2, "Não abre. Não dá para confiar em estranhos."],
    [-1, "Ajuda de longe, indicando um lugar."],
    [1, "Oferece um jantar e uma noite de sono."],
    [2, "Monta um quarto e a pessoa vira da família."],
  ]),
  pergunta("b2", "bondade", "O que mais importa para a sua família é…", [
    [-2, "O nome e o lugar que a gente ocupa."],
    [-1, "Estar bem, antes de pensar nos outros."],
    [1, "Ser gente boa com quem está perto."],
    [2, "Fazer do mundo um lugar mais justo."],
  ]),
  pergunta("b3", "bondade", "Uma pessoa de fora, bem diferente de vocês, quer entrar para a família. Na sua casa…", [
    [-2, "Ela teria que provar que merece."],
    [-1, "Seria bem tratada, mas com distância."],
    [1, "Seria recebida com curiosidade e carinho."],
    [2, "Viraria parte da família no primeiro almoço."],
  ]),
  pergunta("b4", "bondade", "A herança da família deveria ir para…", [
    [-2, "Quem levar o nome adiante."],
    [-1, "Os filhos, em partes iguais."],
    [1, "Os filhos, com uma parte para quem precisa."],
    [2, "Quem precisar mais, seja da família ou não."],
  ]),
  pergunta("l1", "lideranca", "Quem manda na sua casa?", [
    [-2, "Ninguém. Cada um faz o que quer."],
    [-1, "A gente decide junto, devagar."],
    [1, "Tem alguém que organiza, mas ouve todo mundo."],
    [2, "Tem alguém que dá a palavra final, e pronto."],
  ]),
  pergunta("l2", "lideranca", "O sobrenome da sua família, para você, é…", [
    [-2, "Só um nome no documento."],
    [-1, "Uma lembrança boa de onde eu vim."],
    [1, "Algo que eu quero honrar."],
    [2, "Um legado que eu quero levar mais longe."],
  ]),
  pergunta("l3", "lideranca", "Numa crise, a sua família…", [
    [-2, "Espera alguém de fora resolver."],
    [-1, "Se junta e vê o que dá para fazer."],
    [1, "Faz um plano e divide as tarefas."],
    [2, "Assume o comando, e os outros vêm atrás."],
  ]),
  pergunta("l4", "lideranca", "O que a sua família espera dos filhos é…", [
    [-2, "Que sejam felizes, do jeito que for."],
    [-1, "Que sigam o próprio caminho com calma."],
    [1, "Que se esforcem e cheguem longe."],
    [2, "Que sejam os melhores no que fizerem."],
  ]),
];

export const HP_FAMILIA: TesteDef = {
  id: "hp-familia",
  titulo: "Família bruxa",
  pergunta: "Qual família bruxa você seria?",
  descricao:
    "Weasley, Malfoy, Lovegood, Black e mais 36 famílias do mundo bruxo: descubra de qual casa você seria, pelo jeito como você vive em família.",
  emoji: "",
  cor: "#d9b24a",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias,
  tresMelhores: true,
  aviso:
    "Não tem relação com a Warner Bros., com J.K. Rowling nem com os jogos. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarPerfil(HP_FAMILIA_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularPerfilPorDirecao(escolhas, perfis);
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
