/**
 * Teste "Qual pecado capital é o seu?" Formato "categorias", em tom leve e divertido.
 * Perguntas originais sobre manias do dia a dia: 14 perguntas × 4 opções.
 * São 7 pecados, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * A Luxúria aqui é o lado do charme, da vaidade e dos prazeres da vida.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const ORG = "orgulho", AVA = "avareza", LUX = "luxuria", IRA = "ira", GUL = "gula", INV = "inveja", PRE = "preguica";

/** Ilustrações já salvas em public/images/testes/pecados/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/pecados/${key}.png` : undefined);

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
  q("domingo", "Como é o seu domingo ideal?", [
    [ORG, "Recebendo elogios no almoço de família."],
    [AVA, "Fazendo as contas do mês com um café de casa."],
    [INV, "Vendo o que todo mundo fez no fim de semana."],
    [PRE, "Na cama até as quatro da tarde."],
  ]),
  q("conta", "Chegou a conta do restaurante. Você…", [
    [AVA, "Calcula exatamente o que cada um comeu."],
    [LUX, "Pede mais um drink antes de pagar."],
    [IRA, "Reclama da taxa de serviço."],
    [GUL, "Pede a sobremesa antes de fechar a conta."],
  ]),
  q("defeito", "Qual é o seu defeito, com toda a sinceridade?", [
    [LUX, "Sou vaidos{a} demais."],
    [IRA, "Perco a paciência fácil."],
    [INV, "Comparo a minha vida com a dos outros."],
    [PRE, "Deixo tudo para a última hora."],
  ]),
  q("discussao", "Numa discussão, você…", [
    [ORG, "Nunca admite que errou."],
    [AVA, "Não abre mão do que é seu."],
    [IRA, "Fala alto e depois se arrepende."],
    [GUL, "Pede uma pizza para acalmar os ânimos."],
  ]),
  q("presente", "Qual presente te deixaria mais feliz?", [
    [ORG, "Um troféu com o meu nome."],
    [LUX, "Um perfume caríssimo."],
    [GUL, "Uma cesta cheia de doces."],
    [PRE, "Um travesseiro novo."],
  ]),
  q("selfie", "Quando alguém posta uma foto sua, você…", [
    [ORG, "Só deixa postar se eu estiver perfeit{a}."],
    [AVA, "Pergunta se vai ganhar alguma coisa com isso."],
    [INV, "Repara quem ficou melhor na foto."],
    [PRE, "Nem viu, estava dormindo."],
  ]),
  q("festa", "Numa festa, você é quem…", [
    [LUX, "Está mais arrumad{a} de todos."],
    [IRA, "Briga com o DJ pela música."],
    [GUL, "Fica perto da mesa de salgadinhos."],
    [INV, "Repara na roupa de todo mundo."],
  ]),
  q("dinheiro", "Você ganhou um dinheiro inesperado. Você…", [
    [ORG, "Conta para todo mundo."],
    [AVA, "Guarda tudo, sem gastar nada."],
    [INV, "Compra aquilo que o seu amigo tem."],
    [PRE, "Usa para pagar alguém para fazer as suas tarefas."],
  ]),
  q("transito", "O trânsito parou de vez. Você…", [
    [LUX, "Aproveita para retocar o visual."],
    [IRA, "Buzina sem parar."],
    [GUL, "Come o lanche que guardou para depois."],
    [INV, "Fica de olho no carro do lado."],
  ]),
  q("trabalho", "No trabalho em grupo, você…", [
    [ORG, "Quer o crédito por tudo."],
    [AVA, "Não empresta as suas canetas."],
    [LUX, "Faz a apresentação ficar linda."],
    [PRE, "Some e reaparece só para apresentar."],
  ]),
  q("frase", "Qual frase combina com você?", [
    [IRA, "Não me provoca."],
    [GUL, "Saco vazio não para em pé."],
    [INV, "Por que não eu?"],
    [PRE, "Amanhã eu faço."],
  ]),
  q("ferias", "Nas férias, você…", [
    [ORG, "Escolhe um destino para impressionar."],
    [AVA, "Procura o pacote mais barato possível."],
    [IRA, "Briga com a companhia aérea."],
    [GUL, "Monta o roteiro pelos restaurantes."],
  ]),
  q("segunda", "Segunda-feira de manhã. Você…", [
    [LUX, "Escolhe a roupa mais bonita para começar bem."],
    [GUL, "Só funciona depois de um café da manhã reforçado."],
    [INV, "Pensa em quem está de férias."],
    [PRE, "Aperta o soneca cinco vezes."],
  ]),
  q("elogio", "Que elogio você mais gosta de ouvir?", [
    [ORG, "\"Você é incrível.\""],
    [AVA, "\"Como você é econômic{a}!\""],
    [LUX, "\"Que charme!\""],
    [IRA, "\"Ninguém mexe com você.\""],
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
