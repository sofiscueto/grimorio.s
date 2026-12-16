/**
 * Teste "Qual é o seu estilo de conflito?" Formato "categorias".
 * Perguntas originais: 12 perguntas × 5 opções, uma de cada estilo (cada estilo aparece 12 vezes).
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { montarCategorias, type Pergunta, type TesteDef } from "./comum";
import { calcularSimples, fabricaResultado, perguntaSimples as q } from "./simples";

const COM = "competir", COL = "colaborar", MEI = "meiotermo", EVI = "evitar", ACO = "acomodar";

/** Ilustrações já salvas em public/images/testes/conflito/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([COM, COL, MEI, EVI, ACO]);
const estilo = fabricaResultado("conflito", IMAGENS);

export const CONFLITO_CATEGORIAS = [
  estilo(COM, "Competir", "Eu luto pelo que acredito", "#d9481f", "Num conflito, você compete: defende a sua posição com força e não desiste fácil. É ótimo quando a causa é importante ou quando alguém precisa tomar uma decisão rápida. Às vezes, perguntar o que o outro precisa transforma uma vitória em algo ainda melhor."),
  estilo(COL, "Colaborar", "Dá para todo mundo ganhar", "#3fa86a", "Num conflito, você colabora: quer entender os dois lados e achar uma solução que deixe todo mundo bem de verdade. Isso dá trabalho e leva tempo, mas costuma resolver de vez. As pessoas confiam em você justamente por isso."),
  estilo(MEI, "Meio-termo", "Cada um cede um pouco", "#c9a227", "Num conflito, você busca o meio-termo: cada um abre mão de uma parte e a vida segue. É prático, justo e evita brigas longas. Só vale perceber quando o assunto pede mais do que dividir ao meio."),
  estilo(EVI, "Evitar", "Melhor deixar a poeira baixar", "#7a9ab8", "Num conflito, você evita: prefere sair de perto, esperar ou deixar para lá. Às vezes esse tempo é sábio e impede que as coisas piorem. Só não deixe para sempre o que precisa ser conversado: você também merece ser ouvid{a}."),
  estilo(ACO, "Acomodar", "Se é importante para você, fica com você", "#d4689a", "Num conflito, você acomoda: cede para que o outro fique bem e a relação continue em paz. É um gesto generoso, e muita gente ama você por isso. Lembre só que as suas vontades também merecem espaço na conversa."),
];

export const CONFLITO_PERGUNTAS: Pergunta[] = [
  q("filme", "Você e um amigo querem filmes diferentes.", [
    [COM, "Defendo o meu até ele ceder."],
    [COL, "Procuramos um terceiro filme que os dois queiram muito."],
    [MEI, "Hoje o dele, semana que vem o meu."],
    [EVI, "Digo que tanto faz e fico no celular."],
    [ACO, "Vamos no dele: ele parece querer mais."],
  ]),
  q("ideias", "Num trabalho em grupo, as ideias batem de frente.", [
    [COM, "Mostro por que a minha é a melhor."],
    [COL, "Junto as melhores partes de cada uma."],
    [MEI, "Fico com metade de cada."],
    [EVI, "Espero a poeira baixar e vejo no que dá."],
    [ACO, "Aceito a do outro para o grupo andar."],
  ]),
  q("esquenta", "A discussão esquentou. Você…", [
    [COM, "Não saio até ganhar."],
    [COL, "Peço uma pausa e depois volto para resolver junto."],
    [MEI, "Proponho que cada um ceda um pouco."],
    [EVI, "Saio de perto."],
    [ACO, "Peço desculpas para acabar logo."],
  ]),
  q("viagem", "Na hora de dividir a conta da viagem…", [
    [COM, "Calculo tudo e cobro cada um pelo que usou."],
    [COL, "Montamos juntos uma regra que pareça justa para todos."],
    [MEI, "Divide igual e pronto."],
    [EVI, "Pago o que me disserem e não toco no assunto."],
    [ACO, "Pago um pouco a mais para ninguém se sentir mal."],
  ]),
  q("incomoda", "O que mais te incomoda num conflito?", [
    [COM, "Perder."],
    [COL, "Alguém sair insatisfeito."],
    [MEI, "Ficar empacado sem decisão."],
    [EVI, "O clima pesado."],
    [ACO, "Magoar alguém."],
  ]),
  q("cachorro", "O vizinho reclama do seu cachorro.", [
    [COM, "Defendo o meu cachorro: ele não fez nada demais."],
    [COL, "Pergunto o que incomoda e pensamos juntos numa solução."],
    [MEI, "Passeio em outro horário se ele também ceder em alguma coisa."],
    [EVI, "Passo a sair pela outra porta para não cruzar com ele."],
    [ACO, "Peço desculpas e mudo toda a minha rotina."],
  ]),
  q("lema", "O seu lema numa negociação:", [
    [COM, "Quem pede mais leva mais."],
    [COL, "Dá para todo mundo ganhar."],
    [MEI, "Nem oito nem oitenta."],
    [EVI, "Se der para não negociar, melhor."],
    [ACO, "Se é importante para você, fica com você."],
  ]),
  q("feriado", "Quem você namora quer passar o feriado com a família; você queria viajar.", [
    [COM, "Insisto na viagem até convencer."],
    [COL, "Pensamos juntos num plano que tenha as duas coisas, como viajar para a cidade da família."],
    [MEI, "Metade do feriado em cada lugar."],
    [EVI, "Não falo nada e deixo decidirem."],
    [ACO, "Vamos para a família, tudo bem por mim."],
  ]),
  q("magoou", "Uma amiga te magoou sem perceber.", [
    [COM, "Cobro uma explicação na hora."],
    [COL, "Conto como me senti e ouço o lado dela."],
    [MEI, "Falo rapidinho e deixo o resto passar."],
    [EVI, "Não falo nada e me afasto um pouco."],
    [ACO, "Deixo para lá: ela não fez por mal."],
  ]),
  q("certo", "Você tem certeza de que está cert{a}, mas o outro não aceita.", [
    [COM, "Trago provas até ele admitir."],
    [COL, "Tento entender por que ele pensa diferente."],
    [MEI, "Cada um fica com um pedaço da razão."],
    [EVI, "Deixo para lá, não vale a pena."],
    [ACO, "Deixo ele achar que está certo."],
  ]),
  q("jogo", "No jogo de domingo com os amigos, uma falta polêmica.", [
    [COM, "Brigo pela marcação."],
    [COL, "Proponho uma regra para os próximos lances."],
    [MEI, "Bola ao chão e segue."],
    [EVI, "Fico de canto esperando decidirem."],
    [ACO, "Dou a falta para o outro time."],
  ]),
  q("dizem", "O que dizem de você numa briga?", [
    [COM, "Que é difícil ganhar de você."],
    [COL, "Que você sempre quer resolver de verdade."],
    [MEI, "Que você é just{a}."],
    [EVI, "Que você some."],
    [ACO, "Que você cede demais."],
  ]),
];

export const CONFLITO: TesteDef = {
  id: "conflito",
  titulo: "Estilo de conflito",
  pergunta: "Como você lida com conflitos?",
  descricao: "Competir, colaborar, meio-termo, evitar ou acomodar: descubra o que você faz quando as vontades batem de frente.",
  emoji: "",
  cor: "#c0562b",
  formato: "categorias",
  grupo: "emocoes",
  usaGenero: true,
  categorias: CONFLITO_CATEGORIAS,
  aviso: "Teste só para diversão, não é diagnóstico. Inspirado nos cinco estilos de conflito de Thomas e Kilmann; os textos foram escritos para o site.",
  montar: (rand) => montarCategorias(CONFLITO_PERGUNTAS, rand),
  calcular: calcularSimples(CONFLITO_CATEGORIAS.map((c) => c.key)),
};
