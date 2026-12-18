/**
 * Teste "Qual pecado capital é o seu?" Formato "categorias", em tom leve e divertido.
 * Perguntas originais sobre manias do dia a dia: 14 perguntas × 4 opções.
 * São 7 pecados, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * A Luxúria aqui é o lado do charme, da vaidade e dos prazeres da vida.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const ORG = "orgulho", AVA = "avareza", LUX = "luxuria", IRA = "ira", GUL = "gula", INV = "inveja", PRE = "preguica";

/** Ilustrações já salvas em public/images/testes/pecados/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([ORG, AVA, LUX, IRA, GUL, INV, PRE]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/pecados/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

const pecado = (key: string, name: string, sub: string, color: string, description: string): Categoria => ({ key, name, sub, emoji: "", color, description, imagem: imagem(key) });

export const PECADOS_CATEGORIAS: Categoria[] = [
  pecado(ORG, "Orgulho", "Quem erra? Eu não", "#7a2fa0", "O seu pecado é o orgulho. Você sabe do seu valor (talvez até demais), detesta pedir desculpas e acha difícil admitir que errou. Mas é dessa autoconfiança que vem a sua força."),
  pecado(AVA, "Avareza", "Cada centavo conta", "#c9a227", "O seu pecado é a avareza. Você guarda tudo, divide a conta no centavo e pensa três vezes antes de gastar. Mas, quando o aperto chega, é você quem tem uma reserva para salvar o grupo."),
  pecado(LUX, "Luxúria", "O charme em pessoa", "#d4285a", "O seu pecado é a luxúria, do jeito mais charmoso. Vaidos{a}, [encantadora|encantador|encantadore] e apaixonad{a} pelos prazeres da vida, você ama se sentir bonit{a} e chamar atenção por onde passa."),
  pecado(IRA, "Ira", "Pavio curtíssimo", "#c0392b", "O seu pecado é a ira. Você explode rápido, não leva desaforo para casa e sente tudo com muita intensidade. A boa notícia: passa logo, e ninguém defende quem ama com tanta garra."),
  pecado(GUL, "Gula", "Só mais um pedacinho", "#e07a26", "O seu pecado é a gula. Você vive pensando na próxima refeição, nunca recusa uma sobremesa e acha que qualquer encontro fica melhor com comida. E está cert{a}."),
  pecado(INV, "Inveja", "A grama do vizinho", "#3f9a4a", "O seu pecado é a inveja, na versão mais leve. Você repara em tudo o que os outros têm e às vezes compara demais. Mas é essa vontade de ter mais que te faz correr atrás dos seus sonhos."),
  pecado(PRE, "Preguiça", "Amanhã eu faço", "#6a8ab0", "O seu pecado é a preguiça. Você ama uma cama, uma soneca e um plano cancelado. Deixa tudo para depois, mas, quando finalmente faz, faz do jeito mais esperto e com o menor esforço possível."),
];

export const PECADOS_PERGUNTAS: Pergunta[] = [
  q("domingo", "Domingo de manhã. Onde você está?", [
    ["orgulho", "Postando algo que fiz e que ficou muito bom."],
    ["preguica", "Na cama. E vou continuar."],
    ["avareza", "Fazendo as contas do mês com um café de casa."],
    ["inveja", "Vendo as fotos do fim de semana dos outros."],
  ]),
  q("trabalho", "No trabalho, qual é o seu jeito?", [
    ["orgulho", "Faço melhor que todo mundo, e não escondo isso."],
    ["preguica", "Faço o necessário. Nem um minuto a mais."],
    ["avareza", "Quero saber quanto eu ganho com cada coisa."],
    ["luxuria", "Escolho o lugar mais confortável e capricho no visual."],
  ]),
  q("conta", "Chegou a conta do restaurante. Você…", [
    ["avareza", "Confiro item por item e pago só o que eu comi."],
    ["gula", "Peço a sobremesa antes de pagar."],
    ["luxuria", "Pago tudo. O momento valeu."],
    ["ira", "Reclamo da taxa de serviço."],
  ]),
  q("elogio", "Que elogio te deixa se achando?", [
    ["orgulho", "Ninguém faz isso como você."],
    ["ira", "Você não leva desaforo para casa."],
    ["avareza", "Você sabe muito bem cuidar do seu dinheiro."],
    ["luxuria", "Você tem um charme irresistível."],
  ]),
  q("defeito", "Qual destas confissões é a sua?", [
    ["luxuria", "Não resisto a um prazer, mesmo que custe caro."],
    ["preguica", "Adio tudo."],
    ["ira", "Explodo rápido demais."],
    ["inveja", "Me comparo com todo mundo."],
  ]),
  q("ferias", "Como seriam as suas férias?", [
    ["orgulho", "Num lugar que eu possa mostrar para todo mundo depois."],
    ["gula", "Uma viagem gastronômica, de restaurante em restaurante."],
    ["avareza", "Na casa de alguém, para não gastar com hotel."],
    ["ira", "Qualquer uma, contanto que ninguém me tire do sério."],
  ]),
  q("discussao", "Numa discussão, você…", [
    ["orgulho", "Não admito que errei. Nunca."],
    ["gula", "Saio para comer alguma coisa e esqueço o assunto."],
    ["avareza", "Lembro quem está devendo para quem."],
    ["ira", "Levanto a voz sem perceber."],
  ]),
  q("transito", "Preso no trânsito, você…", [
    ["luxuria", "Aumento o som e canto como se fosse um show."],
    ["inveja", "Olho o carro do lado e penso que queria um igual."],
    ["ira", "Buzino até a mão doer."],
    ["gula", "Abro o pacote de biscoito que estava guardado."],
  ]),
  q("presente", "Que presente você mais gostaria de ganhar?", [
    ["orgulho", "Um prêmio com o meu nome gravado."],
    ["preguica", "Um dia inteiro sem compromisso nenhum."],
    ["luxuria", "Um dia de spa, perfume e roupa nova."],
    ["gula", "Uma cesta enorme de comidas especiais."],
  ]),
  q("frase", "O que você já se pegou dizendo?", [
    ["ira", "Fala de novo para você ver."],
    ["preguica", "Amanhã eu faço."],
    ["gula", "Só mais um pedaço."],
    ["inveja", "Por que comigo nunca é assim?"],
  ]),
  q("selfie", "Você tira uma foto. Para quê?", [
    ["orgulho", "Para postar e receber elogios."],
    ["preguica", "Eu não tiro. Dá trabalho."],
    ["avareza", "Para guardar. Lembrança é patrimônio."],
    ["inveja", "Para competir com a foto de alguém."],
  ]),
  q("segunda", "Segunda-feira. Como começa?", [
    ["luxuria", "Com um café caprichado e uma roupa que me deixa bem."],
    ["preguica", "Com três sonecas no despertador."],
    ["gula", "Com um café da manhã enorme."],
    ["inveja", "Com alguém contando como foi o fim de semana incrível dele."],
  ]),
  q("festa", "Num casamento, você é quem…", [
    ["luxuria", "Dança com todo mundo e aproveita cada segundo."],
    ["inveja", "Repara em quem está mais bem vestido."],
    ["ira", "Briga com alguém que pisou no seu pé."],
    ["gula", "Não sai de perto da mesa de comida."],
  ]),
  q("dinheiro", "O que o dinheiro significa para você?", [
    ["orgulho", "Uma prova do meu valor."],
    ["preguica", "Um jeito de não precisar fazer as coisas."],
    ["avareza", "Segurança. Quanto mais, melhor."],
    ["inveja", "Algo que os outros sempre parecem ter mais."],
  ]),
];

export const PECADOS: TesteDef = {
  id: "pecados",
  titulo: "Sete pecados capitais",
  pergunta: "Qual pecado capital é o seu?",
  descricao: "Orgulho, Avareza, Luxúria, Ira, Gula, Inveja ou Preguiça: descubra, sem culpa, qual é o seu pecado favorito.",
  emoji: "",
  cor: "#8a1f2a",
  formato: "categorias",
  grupo: "personalidade",
  usaGenero: true,
  categorias: PECADOS_CATEGORIAS,
  aviso: "É só uma brincadeira, sem julgamento nenhum: ninguém aqui vai para o castigo.",
  montar: (rand) => montarCategorias(PECADOS_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, PECADOS_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
