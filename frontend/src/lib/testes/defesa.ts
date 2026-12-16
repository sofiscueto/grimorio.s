/**
 * Teste "Qual é o seu mecanismo de defesa?" Formato "categorias".
 * Perguntas originais sobre o jeito de reagir ao que incomoda: 12 perguntas × 4 opções, cada mecanismo aparece 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { montarCategorias, type Pergunta, type TesteDef } from "./comum";
import { calcularSimples, fabricaResultado, perguntaSimples as q } from "./simples";

const HUM = "humor", RAC = "racionalizacao", NEG = "negacao", PRO = "projecao";
const SUB = "sublimacao", DESL = "deslocamento", EVI = "evitacao", INT = "intelectualizacao";

/** Ilustrações já salvas em public/images/testes/defesa/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["humor", "racionalizacao", "negacao", "projecao", "sublimacao", "deslocamento", "evitacao", "intelectualizacao"]);
const mecanismo = fabricaResultado("defesa", IMAGENS);

export const DEFESA_CATEGORIAS = [
  mecanismo(HUM, "Humor", "Rir para não doer", "#e0a526", "Quando algo pesa, você faz piada. O humor é o seu jeito de deixar o difícil mais leve, para você e para quem está perto, e muitas vezes funciona lindamente. Só vale lembrar que dá para rir e também se permitir sentir."),
  mecanismo(RAC, "Racionalização", "Sempre existe uma boa explicação", "#4a8fe0", "Você encontra um bom motivo para tudo o que acontece, e isso te ajuda a seguir em frente sem se afundar. É uma forma inteligente de se proteger. De vez em quando, porém, a explicação mais simples é que aquilo doeu, e tudo bem admitir."),
  mecanismo(NEG, "Negação", "Está tudo bem (será?)", "#9aa3b5", "Diante do que assusta, a sua primeira reação é agir como se não fosse bem assim. Isso te dá tempo para respirar antes de encarar o problema. Quando estiver [pronta|pronto|pronte], olhar para ele com calma costuma ser menos assustador do que parece."),
  mecanismo(PRO, "Projeção", "O espelho virado para fora", "#c0567a", "Às vezes você enxerga nos outros o que está sentindo por dentro: a irritação, o ciúme, a saudade. Isso é muito humano. Perguntar \"isso é dele ou é meu?\" já é um superpoder, e você tem sensibilidade de sobra para isso."),
  mecanismo(SUB, "Sublimação", "Transformar o que sente em criação", "#3fa86a", "Você pega o que incomoda e transforma em algo: treino, arte, trabalho, um projeto novo. É considerado um dos jeitos mais maduros de lidar com as emoções, e quem está por perto se inspira com isso. Só não esqueça de descansar entre uma criação e outra."),
  mecanismo(DESL, "Deslocamento", "A emoção que muda de endereço", "#d9581f", "Quando não dá para resolver com quem causou o problema, a emoção acaba indo parar em outro lugar: numa porta batida, num tom mais seco com quem não tinha nada a ver. Perceber isso é o primeiro passo, e você já está dando ele agora."),
  mecanismo(EVI, "Evitação", "Longe dos olhos, longe do coração", "#5aa0b8", "O seu jeito de se proteger é desviar do que dói: mudar de assunto, adiar, maratonar uma série. Às vezes esse respiro é exatamente o que você precisa. O truque é voltar ao assunto quando estiver mais forte, em vez de deixá-lo crescer na gaveta."),
  mecanismo(INT, "Intelectualização", "Pensar no lugar de sentir", "#7a5cc8", "Você transforma o que sente em análise: pesquisa, entende, explica. A sua cabeça é um lugar seguro, e isso te ajuda a manter a calma quando tudo balança. Deixar a emoção aparecer um pouquinho, sem precisar de explicação, também pode ser bom."),
];

/** Combinações de cada pergunta montadas para que cada mecanismo apareça exatamente 6 vezes. */
export const DEFESA_PERGUNTAS: Pergunta[] = [
  q("critica", "Você recebe uma crítica dura. Qual é a sua primeira reação?", [
    [HUM, "Faço uma piada sobre isso antes que alguém faça."],
    [RAC, "Encontro um bom motivo: não foi bem culpa minha."],
    [NEG, "Sigo como se não tivesse me afetado em nada."],
    [PRO, "Penso que a pessoa está é com algum problema dela."],
  ]),
  q("dia-ruim", "Um dia muito ruim. Como você descarrega?", [
    [SUB, "Vou treinar, desenhar ou escrever: transformo em alguma coisa."],
    [DESL, "Acabo sendo mais ríspid{a} com quem não tem nada a ver."],
    [EVI, "Durmo ou maratono uma série, qualquer coisa para não pensar."],
    [INT, "Tento entender, quase como um estudo, por que me senti assim."],
  ]),
  q("termino", "Um término. O que mais parece com você?", [
    [HUM, "Faço meme da minha própria desgraça."],
    [NEG, "Acho que é só uma fase e que logo tudo volta ao normal."],
    [SUB, "Começo um projeto novo e coloco toda a energia nele."],
    [EVI, "Evito todos os lugares e músicas que lembram a pessoa."],
  ]),
  q("aniversario", "Você esqueceu o aniversário de alguém importante.", [
    [RAC, "Explico: a semana estava impossível, qualquer um esqueceria."],
    [PRO, "Fico achando que é a pessoa que anda distante de mim."],
    [DESL, "Fico irritad{a} com o celular, a agenda, com tudo."],
    [INT, "Analiso onde a minha organização falhou e monto um sistema."],
  ]),
  q("raiva", "Alguém te deixa com raiva e você não pode responder. E aí?", [
    [HUM, "Faço uma piada ácida depois, com os amigos."],
    [RAC, "Me convenço de que nem valia a pena responder."],
    [SUB, "Uso a raiva de combustível para treinar ou criar."],
    [DESL, "Chego em casa e bato a porta com força."],
  ]),
  q("conta", "Chega uma conta bem mais alta do que você esperava.", [
    [NEG, "Deve ser erro, com certeza vão corrigir."],
    [PRO, "Penso que quem anda gastando demais são os outros da casa."],
    [EVI, "Deixo o envelope fechado na gaveta por uns dias."],
    [INT, "Monto uma planilha detalhada de onde o dinheiro foi parar."],
  ]),
  q("saudade", "Alguém de quem você gosta muito se mudou para longe.", [
    [HUM, "Mando áudios engraçados todo dia para disfarçar a falta."],
    [PRO, "Digo que é a pessoa que deve estar morrendo de saudade, não eu."],
    [SUB, "Escrevo, componho ou pinto alguma coisa sobre essa falta."],
    [INT, "Leio tudo sobre como a distância muda as amizades."],
  ]),
  q("prova", "Você não passou numa prova ou entrevista importante.", [
    [RAC, "Penso que nem queria tanto assim."],
    [NEG, "Ajo como se nem tivesse feito."],
    [DESL, "Passo o resto do dia de mau humor com a família."],
    [EVI, "Mudo de assunto toda vez que alguém pergunta."],
  ]),
  q("amigo", "Um amigo está num momento difícil e você não sabe o que fazer.", [
    [HUM, "Tento fazer ele rir para aliviar."],
    [RAC, "Penso que ele vai ficar bem, todo mundo passa por isso."],
    [EVI, "Fico sem jeito e acabo sumindo um pouco."],
    [INT, "Pesquiso tudo sobre o assunto para entender."],
  ]),
  q("estresse", "Alguém comenta que você anda muito estressad{a}.", [
    [NEG, "Eu? Estou ótim{a}."],
    [PRO, "Respondo que quem anda estressada é a pessoa."],
    [SUB, "Concordo e vou fazer uma aula de dança para extravasar."],
    [DESL, "Desconto no primeiro que me pede alguma coisa depois."],
  ]),
  q("familia", "Uma discussão feia em família.", [
    [HUM, "Solto uma piada para quebrar o clima."],
    [NEG, "No dia seguinte, ajo como se nada tivesse acontecido."],
    [DESL, "Fico de mau humor com quem nem estava na discussão."],
    [INT, "Explico tudo com argumentos, sem deixar a emoção entrar."],
  ]),
  q("ciume", "Você sente ciúme de alguém.", [
    [RAC, "Me convenço de que é só cuidado, não ciúme."],
    [PRO, "Acho que a outra pessoa é que está com ciúme de mim."],
    [SUB, "Transformo em motivação para me cuidar e crescer."],
    [EVI, "Me afasto um pouco para não ter que sentir."],
  ]),
];

export const DEFESA: TesteDef = {
  id: "defesa",
  titulo: "Mecanismo de defesa",
  pergunta: "Qual é o seu mecanismo de defesa?",
  descricao: "Humor, racionalização, negação, sublimação e mais quatro: descubra como a sua cabeça te protege quando algo incomoda.",
  emoji: "",
  cor: "#6a7fc0",
  formato: "categorias",
  grupo: "emocoes",
  usaGenero: true,
  categorias: DEFESA_CATEGORIAS,
  aviso: "Teste só para diversão, não é diagnóstico. Os mecanismos de defesa vêm da psicologia; os textos foram escritos para o site.",
  montar: (rand) => montarCategorias(DEFESA_PERGUNTAS, rand),
  calcular: calcularSimples(DEFESA_CATEGORIAS.map((c) => c.key)),
};
