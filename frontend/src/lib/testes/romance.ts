/**
 * Teste "Qual é a sua dinâmica no romance?" Formato "categorias".
 * Perguntas originais: 12 perguntas × 4 opções, cada dinâmica aparece 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { montarCategorias, type Pergunta, type TesteDef } from "./comum";
import { calcularSimples, fabricaResultado, perguntaSimples as q } from "./simples";

const GOL = "golden", GAT = "gatopreto", PRO = "protetor", SON = "sonhador", BRI = "brincalhao", INT = "intenso";

/** Ilustrações já salvas em public/images/testes/romance/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["golden", "gatopreto", "protetor", "sonhador", "brincalhao", "intenso"]);
const dinamica = fabricaResultado("romance", IMAGENS);

export const ROMANCE_CATEGORIAS = [
  dinamica(GOL, "Golden retriever", "Amor de portão abanando o rabo", "#e0a526", "No romance, você é golden retriever: anima, demonstra, manda mensagem de bom dia e fica feliz só de ver a pessoa chegar. Não tem joguinho com você, tem entusiasmo. Quem te ama se sente a pessoa mais especial do mundo."),
  dinamica(GAT, "Gato preto", "Escolhe quem merece", "#3a3a4a", "No romance, você é gato preto: reservad{a}, [observadora|observador|observadore] e difícil de ler, mas, quando escolhe alguém, é para valer. O seu carinho é discreto e precioso, e quem recebe sabe o quanto vale."),
  dinamica(PRO, "Protetor", "\"Me avisa quando chegar\"", "#2f6fc0", "No romance, você é [protetora|protetor|protetore]: cuida, resolve, fica de olho para que nada de ruim aconteça com quem você ama. Do seu lado, a pessoa se sente segura. Só não esqueça que cuidar também é deixar o outro cuidar de você."),
  dinamica(SON, "Sonhador", "Playlist, poema e pôr do sol", "#8a6cd0", "No romance, você é [sonhadora|sonhador|sonhadore]: imagina a vida a dois em detalhes, faz playlist, escreve bilhete e transforma uma terça-feira em cena de filme. O seu amor tem cor de conto de fadas."),
  dinamica(BRI, "Brincalhão", "Implica porque gosta", "#3fa86a", "No romance, você é [brincalhona|brincalhão|brincalhone]: provoca, faz piada, inventa apelido bobo e transforma tudo em diversão. O seu jeito de dizer \"eu te amo\" é fazer a pessoa rir até doer a barriga."),
  dinamica(INT, "Intenso", "Oito ou oitenta", "#b3121b", "No romance, você é intens{a}: sente tudo com profundidade, quer conversas de madrugada e não sabe amar pela metade. É raro alguém se entregar assim, e quem vive isso com você não esquece nunca."),
];

/** Combinações de cada pergunta montadas para que cada dinâmica apareça exatamente 8 vezes. */
export const ROMANCE_PERGUNTAS: Pergunta[] = [
  q("demonstra", "Como você mostra que gosta de alguém?", [
    [PRO, "Fico de olho para que nada de ruim aconteça."],
    [SON, "Imagino a nossa vida juntos em detalhes."],
    [BRI, "Implico, provoco e faço rir."],
    [INT, "Com tudo: mensagens, presença, entrega."],
  ]),
  q("encontro", "No primeiro encontro, você…", [
    [GOL, "Chego animad{a} e falo sem parar."],
    [GAT, "Fico na minha, observando."],
    [BRI, "Faço piada até do cardápio."],
    [INT, "Olho nos olhos e faço uma pergunta profunda."],
  ]),
  q("demora", "A pessoa está demorando para responder.", [
    [GOL, "Mando mais um meme, já com saudade."],
    [GAT, "Nem percebo, estou no meu mundo."],
    [PRO, "Pergunto se chegou bem em casa."],
    [SON, "Imagino que ela está pensando em mim."],
  ]),
  q("te-amo", "O seu jeito de dizer \"eu te amo\":", [
    [GAT, "Deixar alguém entrar no meu espaço já diz tudo."],
    [SON, "Um poema ou uma playlist."],
    [BRI, "Um apelido bobo."],
    [INT, "Dizer olhando nos olhos, sem medo."],
  ]),
  q("date", "Um encontro perfeito:", [
    [GOL, "Parque, cachorro e sorvete."],
    [PRO, "Jantar em casa: eu cozinho e cuido de tudo."],
    [SON, "Ver o pôr do sol num lugar alto."],
    [INT, "Conversar até amanhecer."],
  ]),
  q("briga", "Numa briga de casal, você…", [
    [GOL, "Peço desculpa primeiro: não aguento clima ruim."],
    [GAT, "Me fecho e preciso de um tempo [sozinha|sozinho|sozinhe]."],
    [PRO, "Mesmo com raiva, quero saber se a pessoa está bem."],
    [BRI, "Tento resolver com uma piada."],
  ]),
  q("precisa", "O que você mais precisa numa relação?", [
    [GAT, "Espaço."],
    [PRO, "Saber que a pessoa está segura."],
    [BRI, "Rir junto."],
    [INT, "Profundidade."],
  ]),
  q("mal", "A pessoa que você ama está mal. Você…", [
    [GOL, "Encho de carinho e atenção."],
    [PRO, "Resolvo o que estiver ao meu alcance."],
    [SON, "Planejo uma surpresa."],
    [BRI, "Faço palhaçada até sair um sorriso."],
  ]),
  q("amigos", "Como os amigos descrevem você apaixonad{a}?", [
    [GOL, "Um filhote feliz."],
    [GAT, "Difícil de ler, mas leal."],
    [SON, "Com a cabeça nas nuvens."],
    [INT, "Oito ou oitenta."],
  ]),
  q("mensagem", "Qual mensagem é mais sua?", [
    [GAT, "\"ok\" (mas eu me importo)."],
    [PRO, "\"Me avisa quando chegar.\""],
    [SON, "\"Sonhei com você.\""],
    [INT, "\"Preciso te ver agora.\""],
  ]),
  q("festa", "Numa festa, com quem você ama, você…", [
    [GOL, "Apresento para todo mundo, cheio de orgulho."],
    [PRO, "Fico por perto, de olho em tudo."],
    [BRI, "Puxo para dançar."],
    [INT, "Só tenho olhos para essa pessoa."],
  ]),
  q("filme", "Que tipo de filme romântico você seria?", [
    [GOL, "Uma comédia fofa."],
    [GAT, "Um drama independente cheio de silêncios."],
    [SON, "Um conto de fadas."],
    [BRI, "Uma comédia caótica."],
  ]),
];

export const ROMANCE: TesteDef = {
  id: "romance",
  titulo: "Dinâmica no romance",
  pergunta: "Qual é a sua dinâmica no romance?",
  descricao: "Golden retriever, gato preto, protetor, sonhador, brincalhão ou intenso: como você é quando se apaixona?",
  emoji: "",
  cor: "#e0607a",
  formato: "categorias",
  grupo: "emocoes",
  usaGenero: true,
  categorias: ROMANCE_CATEGORIAS,
  aviso: "Teste só para diversão, não é diagnóstico. Os textos foram escritos para o site.",
  montar: (rand) => montarCategorias(ROMANCE_PERGUNTAS, rand),
  calcular: calcularSimples(ROMANCE_CATEGORIAS.map((c) => c.key)),
};
