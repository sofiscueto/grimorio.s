/**
 * Teste "Qual é o seu tipo de dere?" — arquétipos de anime e mangá sobre o jeito de demonstrar carinho.
 * Formato "categorias". Perguntas originais: 12 perguntas × 4 opções. São 8 tipos, e as combinações de cada
 * pergunta foram montadas para que cada tipo apareça exatamente 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas como no Meio-Sangue ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const DER = "deredere", TSU = "tsundere", KUU = "kuudere", DAN = "dandere", YAN = "yandere", HIM = "himedere", KAM = "kamidere", BAK = "bakadere";

/** Ilustrações já salvas em public/images/testes/dere/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([
  "bakadere", "dandere", "deredere", "himedere", "kamidere", "kuudere", "tsundere", "yandere",
]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/dere/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const DERE_CATEGORIAS: Categoria[] = [
  {
    key: DER,
    imagem: imagem(DER),
    name: "Deredere",
    sub: "Doçura sem filtro",
    emoji: "",
    color: "#ff7eb6",
    description: "Você demonstra carinho o tempo todo, sem vergonha nenhuma. Alegre, [carinhosa|carinhoso|carinhose] e expansiv{a}, faz quem você gosta se sentir a pessoa mais especial do mundo.",
  },
  {
    key: TSU,
    imagem: imagem(TSU),
    name: "Tsundere",
    sub: "Brav{a} por fora, mole por dentro",
    emoji: "",
    color: "#ef5350",
    description: "Você finge que não liga, resmunga e diz que fez \"por acaso\", mas cuida de quem gosta como ninguém. Quando o carinho escapa, vem junto aquele rosto vermelho de vergonha.",
  },
  {
    key: KUU,
    imagem: imagem(KUU),
    name: "Kuudere",
    sub: "Calma que esconde afeto",
    emoji: "",
    color: "#64b5f6",
    description: "Você é calm{a}, reservad{a} e de poucas expressões. Quem não te conhece acha que é frieza, mas quem é próximo sabe: seu carinho aparece em gestos pequenos e numa lealdade enorme.",
  },
  {
    key: DAN,
    imagem: imagem(DAN),
    name: "Dandere",
    sub: "Tímid{a} até confiar",
    emoji: "",
    color: "#a5d6a7",
    description: "Você é quiet{a} e fica sem jeito com gente nova, mas, quando confia, se solta e mostra um lado gentil, engraçado e muito atencioso que poucos têm a sorte de conhecer.",
  },
  {
    key: YAN,
    imagem: imagem(YAN),
    name: "Yandere",
    sub: "Amor intenso demais",
    emoji: "",
    color: "#ab47bc",
    description: "Você ama com tudo e se dedica por inteiro. No anime, o yandere vai longe demais; aqui é só o lado intenso: devoção total, memória para cada detalhe e um ciúme que precisa ser vigiado.",
  },
  {
    key: HIM,
    imagem: imagem(HIM),
    name: "Himedere / Ōjidere",
    sub: "[Princesa|Príncipe|Realeza] que merece mimos",
    emoji: "",
    color: "#ffb74d",
    description: "Você sabe o seu valor e espera ser [tratada|tratado|tratade] como realeza. Gosta de atenção, presentes e gentilezas, e em troca é generos{a} e faz quem está com você se sentir importante também.",
  },
  {
    key: KAM,
    imagem: imagem(KAM),
    name: "Kamidere",
    sub: "Confiança de divindade",
    emoji: "",
    color: "#ffd54f",
    description: "Você tem uma autoconfiança enorme e certeza de que sabe o melhor caminho. Pode parecer arrogante, mas é porque se importa: quer que quem você ama chegue tão longe quanto você.",
  },
  {
    key: BAK,
    imagem: imagem(BAK),
    name: "Bakadere",
    sub: "Trapalhad{a} e adorável",
    emoji: "",
    color: "#4dd0e1",
    description: "Você é distraíd{a}, ingênu{a} e meio desastrad{a}, mas sem nenhuma maldade. Faz todo mundo rir, demonstra carinho do jeito mais atrapalhado possível e é impossível não gostar de você.",
  },
];

// Cada pergunta usa 4 dos 8 tipos; os grupos se repetem duas vezes ao longo das 12 perguntas.
export const DERE_PERGUNTAS: Pergunta[] = [
  q("crush", "A pessoa de quem você gosta senta do seu lado. O que acontece?", [
    ["deredere", "Puxo conversa na hora e já ofereço metade do meu lanche."],
    ["dandere", "Fico vermelh{a} e passo dez minutos pensando no que dizer."],
    ["tsundere", "Reclamo que ela sentou no meu espaço. Mas não peço para sair."],
    ["kuudere", "Continuo o que estava fazendo. Por dentro, o coração disparou."],
  ]),
  q("ajuda", "Alguém derruba os livros no corredor. Você…", [
    ["kuudere", "Ajudo a pegar em silêncio e vou embora sem esperar agradecimento."],
    ["bakadere", "Vou ajudar, tropeço e derrubo os meus também."],
    ["dandere", "Ajudo, sem conseguir olhar no olho da pessoa."],
    ["kamidere", "Ajudo, e explico como carregar livros do jeito certo."],
  ]),
  q("ciume", "A pessoa de quem você gosta está rindo com outra. Você…", [
    ["yandere", "Fico tranquil{a} por fora e anoto mentalmente o nome da outra pessoa."],
    ["bakadere", "Nem percebo. Estou distraíd{a} com outra coisa."],
    ["himedere", "Faço questão de que ela perceba que eu mereço mais atenção."],
    ["kamidere", "Acho graça. Ninguém se compara a mim."],
  ]),
  q("mensagem", "Você mandou mensagem e não teve resposta faz duas horas. O que faz?", [
    ["yandere", "Mando mais algumas. E confiro quando ela esteve online pela última vez."],
    ["bakadere", "Esqueço que mandei e mando de novo a mesma coisa."],
    ["himedere", "Espero que ela venha se desculpar pela demora."],
    ["kamidere", "Ela é que está perdendo. Não mando nada."],
  ]),
  q("presente", "Como você entrega um presente?", [
    ["deredere", "Com um abraço, um cartão enorme e muita empolgação."],
    ["himedere", "Esperando que o meu seja mais bonito do que o de todo mundo."],
    ["tsundere", "Jogo na mão da pessoa e digo que estava sobrando."],
    ["yandere", "Algo feito com as minhas mãos, com muito, muito significado."],
  ]),
  q("defeito", "Qual é o seu defeito?", [
    ["tsundere", "Digo o contrário do que sinto."],
    ["bakadere", "Sou distraíd{a} demais."],
    ["dandere", "Não consigo falar com gente que não conheço."],
    ["himedere", "Gosto de ser tratad{a} como prioridade."],
  ]),
  q("festa", "Num aniversário cheio de gente, você…", [
    ["kuudere", "Fico num canto, de braços cruzados, observando."],
    ["bakadere", "Derrubo uma bebida em alguém no primeiro minuto."],
    ["dandere", "Fico perto do único amigo que conheço."],
    ["kamidere", "Fico no centro, explicando a todos como as coisas deveriam ser."],
  ]),
  q("amigos", "Como você trata os amigos?", [
    ["deredere", "Com carinho, elogio e mensagem de bom dia."],
    ["himedere", "Com generosidade, mas eles precisam saber o meu valor."],
    ["tsundere", "Com implicância. É assim que eu demonstro que gosto."],
    ["yandere", "Com uma dedicação total. Talvez até demais."],
  ]),
  q("elogio", "Alguém te elogia. Qual é a sua reação?", [
    ["deredere", "Agradeço super feliz e elogio de volta."],
    ["kamidere", "Eu sei. Mas obrigad{a} por perceber."],
    ["kuudere", "Digo só obrigad{a}, sem mudar a expressão."],
    ["yandere", "Guardo esse momento para sempre."],
  ]),
  q("confissao", "Como você diria que gosta de alguém?", [
    ["deredere", "Na hora. Por que esperar?"],
    ["kamidere", "Deixando claro que ela tem sorte de eu ter escolhido ela."],
    ["kuudere", "Com uma frase curta e direta, sem rodeios."],
    ["yandere", "Já disse. Várias vezes. Ela vai entender."],
  ]),
  q("briga", "Numa briga, você…", [
    ["tsundere", "Grito, bato a porta, e depois mando mensagem pedindo desculpas."],
    ["bakadere", "Esqueço por que estávamos brigando."],
    ["dandere", "Não falo nada e choro depois, sozinh{a}."],
    ["himedere", "Espero que a outra pessoa venha pedir desculpas."],
  ]),
  q("encontro", "Como seria o encontro ideal?", [
    ["deredere", "Um piquenique com tudo feito por mim."],
    ["dandere", "Um lugar quieto, onde a gente possa conversar sem pressa."],
    ["tsundere", "Um lugar qualquer. Não é como se eu tivesse planejado nada."],
    ["kuudere", "Um museu, ou qualquer lugar onde não precise falar muito."],
  ]),
];

export const DERE: TesteDef = {
  id: "dere",
  titulo: "Dere",
  pergunta: "Qual é o seu tipo de dere?",
  descricao: "Deredere, Tsundere, Kuudere, Dandere, Yandere e mais: descubra qual arquétipo de anime tem o seu jeito de demonstrar carinho.",
  emoji: "",
  cor: "#ff7eb6",
  formato: "categorias",
  grupo: "personalidade",
  usaGenero: true,
  categorias: DERE_CATEGORIAS,
  aviso: "Os tipos de dere são arquétipos criados por fãs de anime e mangá; este teste não é psicológico, é só para brincar.",
  montar: (rand) => montarCategorias(DERE_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, DERE_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
