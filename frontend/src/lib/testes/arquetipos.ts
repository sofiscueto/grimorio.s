/**
 * Teste "Qual é o seu arquétipo?", inspirado nos 12 arquétipos de Jung. Formato "categorias".
 * Perguntas originais sobre o jeito de ser: 18 perguntas × 4 opções.
 * São 12 arquétipos, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const INO = "inocente", COM = "comum", HER = "heroi", CUI = "cuidador", EXP = "explorador", REB = "rebelde";
const AMA = "amante", CRI = "criador", BOB = "bobo", SAB = "sabio", MAG = "mago", GOV = "governante";

/** Ilustrações já salvas em public/images/testes/arquetipos/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([INO, COM, HER, CUI, EXP, REB, AMA, CRI, BOB, SAB, MAG, GOV]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/arquetipos/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

const arquetipo = (key: string, name: string, sub: string, color: string, description: string): Categoria => ({ key, name, sub, emoji: "", color, description, imagem: imagem(key) });

export const ARQUETIPOS_CATEGORIAS: Categoria[] = [
  arquetipo(INO, "Inocente", "A fé no lado bom da vida", "#f0c8d8", "Você acredita no lado bom das pessoas e da vida. Otimista e sincer{a}, busca a felicidade nas coisas simples e tem uma esperança que acalma todo mundo à sua volta."),
  arquetipo(COM, "Pessoa Comum", "O amigo de todo mundo", "#8a9a6a", "Você é pé no chão, simples e [acolhedora|acolhedor|acolhedore], do jeito mais bonito. Quer pertencer, trata todo mundo de igual para igual e faz qualquer pessoa se sentir em casa."),
  arquetipo(HER, "Herói", "A coragem de enfrentar o desafio", "#c0392b", "Você é coragem e determinação. Gosta de provar o próprio valor, enfrenta os desafios de frente e não descansa até proteger quem precisa."),
  arquetipo(CUI, "Cuidador", "O coração que acolhe", "#3fa86a", "Você vive para cuidar. Generos{a} e atent{a}, percebe do que os outros precisam e faz de tudo para que ninguém se sinta sozinho."),
  arquetipo(EXP, "Explorador", "A estrada sem fim", "#d9581f", "Você é liberdade e descoberta. Precisa de horizontes novos, odeia se sentir [presa|preso|prese] e encontra quem você é em cada viagem e aventura."),
  arquetipo(REB, "Rebelde", "A coragem de quebrar as regras", "#3d3d4a", "Você questiona tudo. Independente e [provocadora|provocador|provocadore], não aceita o que é injusto só porque sempre foi assim, e quer mudar o mundo do seu jeito."),
  arquetipo(AMA, "Amante", "Paixão por tudo que é belo", "#d4689a", "Você vive com intensidade. Apaixonad{a} por pessoas, por beleza e por momentos especiais, faz cada relação ser profunda e cada dia ter um pouco de encanto."),
  arquetipo(CRI, "Criador", "A imaginação que vira realidade", "#7a5cc8", "Você precisa criar. Imaginativ{a} e original, transforma ideias em coisas reais e se sente viv{a} de verdade quando está fazendo algo com as próprias mãos."),
  arquetipo(BOB, "Bobo da Corte", "A alegria que alivia tudo", "#e0a526", "Você é leveza e bom humor. Vive o presente, faz todo mundo rir e sabe que uma boa risada é capaz de resolver muita coisa."),
  arquetipo(SAB, "Sábio", "A busca pela verdade", "#2f6fc0", "Você quer entender o mundo. Curios{a} e reflexiv{a}, pensa antes de falar, estuda tudo e é a pessoa de quem todo mundo quer ouvir um conselho."),
  arquetipo(MAG, "Mago", "Transformar o impossível", "#5a3fa0", "Você acredita em transformação. Visionári{a} e intuitiv{a}, enxerga possibilidades onde ninguém vê e faz as coisas acontecerem como se fosse mágica."),
  arquetipo(GOV, "Governante", "Ordem, poder e responsabilidade", "#c9a227", "Você nasceu para organizar e liderar. Responsável e firme, gosta de ter tudo sob controle e cria estabilidade para quem está ao seu redor."),
];

export const ARQUETIPOS_PERGUNTAS: Pergunta[] = [
  q("grupo", "Num grupo novo, como você costuma se encaixar?", [
    ["comum", "Me enturmo fácil. Sou gente como a gente."],
    ["mago", "Observo e, quando falo, mudo o rumo da conversa."],
    ["cuidador", "Percebo quem está sem graça e puxo para perto."],
    ["criador", "Proponho alguma coisa para a gente fazer junto."],
  ]),
  q("legado", "Como você gostaria de ser lembrad{a}?", [
    ["heroi", "Como alguém que não fugiu da luta."],
    ["sabio", "Como alguém que ajudou os outros a entenderem as coisas."],
    ["criador", "Por algo que eu fiz e que continua existindo."],
    ["bobo", "Como alguém que deixou a vida mais leve."],
  ]),
  q("dia", "Como seria um dia perfeito?", [
    ["inocente", "Simples: sol, gente querida e nenhuma notícia ruim."],
    ["amante", "Cheio de sensações: comida boa, música, alguém especial."],
    ["explorador", "Num lugar onde eu nunca estive."],
    ["rebelde", "Fazendo exatamente o que me disseram para não fazer."],
  ]),
  q("festa", "Numa festa, você…", [
    ["comum", "Converso com todo mundo, sem frescura."],
    ["bobo", "Começo a brincadeira que anima a festa."],
    ["heroi", "Resolvo o problema que apareceu, seja ele qual for."],
    ["amante", "Encontro alguém interessante e esqueço do resto."],
  ]),
  q("problema", "Um problema grande aparece. Qual é a sua primeira reação?", [
    ["heroi", "Encaro de frente. É para isso que eu estou aqui."],
    ["governante", "Organizo as pessoas e distribuo as tarefas."],
    ["bobo", "Faço uma piada para aliviar, depois resolvo."],
    ["sabio", "Paro para entender a causa antes de agir."],
  ]),
  q("frase", "Qual destas frases é sua?", [
    ["cuidador", "Já comeu? Precisa de alguma coisa?"],
    ["governante", "Deixa que eu resolvo."],
    ["bobo", "A vida é curta demais para ser séria."],
    ["mago", "Tudo pode mudar, se a gente souber como."],
  ]),
  q("defeito", "Qual é o seu defeito?", [
    ["inocente", "Ignoro problemas, achando que vão se resolver sozinhos."],
    ["governante", "Quero controlar tudo."],
    ["cuidador", "Esqueço de mim cuidando dos outros."],
    ["amante", "Me perco nas pessoas."],
  ]),
  q("casa", "Como é a sua casa?", [
    ["inocente", "Clara, limpa e aconchegante."],
    ["mago", "Cheia de objetos com significado."],
    ["comum", "Prática, confortável e sem ostentação."],
    ["rebelde", "Do meu jeito, por mais estranho que pareça."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    ["comum", "Ficar de fora, não pertencer."],
    ["sabio", "Ser enganad{a} ou viver na ignorância."],
    ["heroi", "Ser frac{a} quando precisarem de mim."],
    ["criador", "Fazer algo medíocre."],
  ]),
  q("motiva", "O que te motiva?", [
    ["heroi", "Provar o meu valor."],
    ["criador", "Ver uma ideia virar realidade."],
    ["explorador", "Descobrir o que tem depois da próxima curva."],
    ["rebelde", "Mudar o que está errado."],
  ]),
  q("ferias", "Como você passa as férias?", [
    ["explorador", "Mochila nas costas, sem roteiro."],
    ["mago", "Num lugar que me transforme de alguma forma."],
    ["rebelde", "Em algum lugar fora do comum."],
    ["bobo", "Onde tiver diversão e gente animada."],
  ]),
  q("regras", "O que você pensa das regras?", [
    ["cuidador", "Sigo, se protegem as pessoas."],
    ["mago", "São só uma forma de ver o mundo. Existem outras."],
    ["explorador", "Me sufocam."],
    ["rebelde", "Foram feitas para serem quebradas."],
  ]),
  q("presente", "Qual presente você daria?", [
    ["amante", "Algo bonito, com perfume, com carinho."],
    ["governante", "Algo de qualidade, caro e útil."],
    ["criador", "Algo que eu mesm{a} fiz."],
    ["mago", "Uma experiência que mude a pessoa."],
  ]),
  q("sonho", "Qual é o seu sonho?", [
    ["inocente", "Ser feliz, só isso."],
    ["governante", "Construir algo que dure e que eu possa comandar."],
    ["criador", "Criar algo que ninguém criou ainda."],
    ["sabio", "Entender como o mundo funciona."],
  ]),
  q("conselho", "Que conselho você costuma dar?", [
    ["inocente", "Vai dar tudo certo, confia."],
    ["sabio", "Pensa bem antes de decidir."],
    ["comum", "Seja você mesm{a}, sem pose."],
    ["bobo", "Ri disso, vai."],
  ]),
  q("trabalho", "Como você é no trabalho?", [
    ["cuidador", "Ajudo todo mundo e acabo sobrecarregad{a}."],
    ["governante", "Assumo a liderança naturalmente."],
    ["explorador", "Preciso de liberdade, ou eu vou embora."],
    ["amante", "Preciso amar o que faço."],
  ]),
  q("filme", "Qual tipo de história você prefere?", [
    ["heroi", "Alguém que vence contra todas as chances."],
    ["rebelde", "Alguém que derruba o sistema."],
    ["cuidador", "Alguém que salva o outro com amor."],
    ["explorador", "Uma jornada a um lugar desconhecido."],
  ]),
  q("elogio", "Qual elogio te toca?", [
    ["inocente", "Você é tão pur{a} de coração."],
    ["sabio", "Você sempre sabe o que dizer."],
    ["comum", "Você é gente boa demais."],
    ["amante", "Você é apaixonante."],
  ]),
];

export const ARQUETIPOS: TesteDef = {
  id: "arquetipos",
  titulo: "Arquétipos de Jung",
  pergunta: "Qual é o seu arquétipo?",
  descricao: "Inocente, Pessoa Comum, Herói, Cuidador, Explorador, Rebelde, Amante, Criador, Bobo da Corte, Sábio, Mago ou Governante: descubra qual dos 12 arquétipos conta a sua história.",
  emoji: "",
  cor: "#8a6cb0",
  formato: "categorias",
  grupo: "personalidade",
  usaGenero: true,
  categorias: ARQUETIPOS_CATEGORIAS,
  aviso: "Não é um teste oficial nem psicológico; é uma versão feita para brincar, inspirada nos 12 arquétipos ligados a Carl Jung.",
  montar: (rand) => montarCategorias(ARQUETIPOS_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, ARQUETIPOS_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
