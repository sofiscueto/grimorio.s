/**
 * Teste "Qual é o seu tipo de dere?" — arquétipos de anime e mangá sobre o jeito de demonstrar carinho.
 * Formato "categorias". Perguntas originais: 12 perguntas × 4 opções. São 8 tipos, e as combinações de cada
 * pergunta foram montadas para que cada tipo apareça exatamente 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas como no Meio-Sangue ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const DER = "deredere", TSU = "tsundere", KUU = "kuudere", DAN = "dandere", YAN = "yandere", HIM = "himedere", KAM = "kamidere", BAK = "bakadere";

/** Ilustrações já salvas em public/images/testes/dere/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/dere/${key}.png` : undefined);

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
  q("crush", "A pessoa de quem você gosta te dá bom dia. Você…", [
    [DER, "Respondo com mil corações e pergunto como foi a noite."],
    [TSU, "Respondo \"hm, bom dia\" e fico o dia inteiro pensando nisso."],
    [KUU, "Respondo \"bom dia\" e sigo, mas guardo o momento."],
    [DAN, "Travo, demoro dez minutos para responder e apago três versões."],
  ]),
  q("ciume", "A pessoa que você ama está conversando animad{a} com outra pessoa. Você…", [
    [YAN, "Quero saber quem é, de onde conhece e por que está rindo tanto."],
    [HIM, "Espero que venha me dar atenção. Eu mereço."],
    [KAM, "Não me preocupo. Ninguém se compara a mim."],
    [BAK, "Nem percebo. Estou tentando abrir um pacote de bolacha."],
  ]),
  q("presente", "Como você entrega um presente?", [
    [DER, "Embrulhado com laço, cartinha e um abraço apertado."],
    [TSU, "Jogo na mão da pessoa e digo que estava sobrando."],
    [YAN, "Algo que mostra que eu lembro de cada detalhe da vida da pessoa."],
    [HIM, "Escolho o mais bonito e caro. E espero um à altura em troca."],
  ]),
  q("festa", "Numa festa cheia de gente, você…", [
    [KUU, "Fico num canto, observando, com cara de quem não está ligando."],
    [DAN, "Fico perto da única pessoa que conheço."],
    [KAM, "Sou o centro das atenções, e isso é natural."],
    [BAK, "Derrubo o refrigerante, peço desculpa e faço três amigos novos."],
  ]),
  q("elogio", "Alguém te faz um elogio sincero. Sua reação?", [
    [DER, "Agradeço toda feliz e elogio de volta."],
    [KUU, "\"Obrigad{a}.\" Por dentro, fico feliz o resto do dia."],
    [YAN, "Guardo esse elogio para sempre e lembro dele toda noite."],
    [KAM, "Eu sei. Mas é bom ouvir."],
  ]),
  q("briga", "Você brigou com alguém que ama. O que faz?", [
    [TSU, "Fico emburrad{a}, mas faço o lanche favorito da pessoa \"sem querer\"."],
    [DAN, "Escrevo uma mensagem longa e demoro para ter coragem de mandar."],
    [HIM, "Espero o pedido de desculpas. Com flores, de preferência."],
    [BAK, "Esqueço o motivo da briga em dez minutos."],
  ]),
  q("encontro", "Qual seria o primeiro encontro ideal?", [
    [DER, "Parque de diversões, algodão-doce e foto em todo brinquedo."],
    [TSU, "Qualquer um, mas eu digo que só fui porque não tinha nada para fazer."],
    [KUU, "Um café tranquilo ou uma biblioteca, com conversa baixinha."],
    [DAN, "Um filme no cinema: assim não preciso falar muito."],
  ]),
  q("mensagem", "Como são as suas mensagens para quem você gosta?", [
    [YAN, "Muitas. E eu fico olhando se a pessoa já visualizou."],
    [HIM, "Curtas. Quem quer falar comigo que puxe assunto."],
    [KAM, "Dou conselhos sobre como a pessoa poderia melhorar a vida dela."],
    [BAK, "Cheias de erro de digitação e figurinha aleatória."],
  ]),
  q("amigos", "Como os seus amigos te descreveriam?", [
    [DER, "Um raio de sol."],
    [TSU, "Difícil de lidar, mas a pessoa mais leal do grupo."],
    [YAN, "Intens{a} em tudo, inclusive nas amizades."],
    [HIM, "Exigente, mas muito generos{a}."],
  ]),
  q("ajuda", "Um amigo precisa de ajuda com algo difícil. Você…", [
    [KUU, "Ajudo sem falar nada e resolvo antes que ele perceba."],
    [DAN, "Ofereço ajuda baixinho e fico feliz quando ele aceita."],
    [KAM, "Explico exatamente o que ele está fazendo de errado."],
    [BAK, "Tento ajudar, quebro alguma coisa, mas a gente ri muito."],
  ]),
  q("confissao", "Como você confessaria o que sente?", [
    [DER, "Falo na hora, com um sorriso enorme."],
    [KUU, "\"Gosto de você.\" Simples, direto e sem mudar a expressão."],
    [YAN, "Com uma carta enorme e uma lista de tudo o que eu admiro."],
    [KAM, "Aviso que a pessoa teve muita sorte de ser a escolhida."],
  ]),
  q("defeito", "Qual é o seu defeito no amor, com toda a sinceridade?", [
    [TSU, "Tenho vergonha de admitir o que sinto."],
    [DAN, "Fico na minha e a pessoa nunca sabe o que eu penso."],
    [HIM, "Peço atenção demais."],
    [BAK, "Esqueço datas importantes (mas lembro do sabor de pizza favorito)."],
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
