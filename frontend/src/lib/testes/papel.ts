/**
 * Teste "Qual é o seu papel no grupo de amigos?" Formato "categorias".
 * Perguntas originais: 12 perguntas × 4 opções, cada papel aparece 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { montarCategorias, type Pergunta, type TesteDef } from "./comum";
import { calcularSimples, fabricaResultado, perguntaSimples as q } from "./simples";

const LID = "lider", CON = "conselheiro", PAL = "palhaco", CUI = "cuidador";
const ORG = "organizador", AVE = "aventureiro", OUV = "ouvinte", CAO = "caos";

/** Ilustrações já salvas em public/images/testes/papel/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["lider", "conselheiro", "palhaco", "cuidador", "organizador", "aventureiro", "ouvinte", "caos"]);
const papel = fabricaResultado("papel", IMAGENS);

export const PAPEL_CATEGORIAS = [
  papel(LID, "O Líder", "Sem você, nada sai do papel", "#d9481f", "No grupo, você é quem lidera: decide o lugar, puxa a conversa e faz o plano acontecer. Os amigos confiam em você para dar o primeiro passo. Deixar alguém decidir de vez em quando também é um jeito de liderar."),
  papel(CON, "O Conselheiro", "Sempre sabe o que dizer", "#7a5cc8", "No grupo, você é quem aconselha: enxerga a situação de fora e dá aquele conselho sensato que ninguém mais pensou. Quando alguém está [perdida|perdido|perdide], é para você que liga. Só lembre de pedir conselho também."),
  papel(PAL, "O Palhaço", "A risada mais alta da roda", "#e0a526", "No grupo, você é quem faz rir: tem uma piada para cada situação e transforma qualquer dia ruim num meme. O grupo seria muito mais sem graça sem você. E, quando você não estiver no clima, tudo bem ficar quiet{a} também."),
  papel(CUI, "O Cuidador", "O colo do grupo", "#e0708a", "No grupo, você é quem cuida: lembra dos aniversários, percebe quem está pra baixo e aparece com sorvete na hora certa. Todo mundo se sente em casa perto de você. Deixe os amigos cuidarem de você também."),
  papel(ORG, "O Organizador", "A planilha que salva a viagem", "#2f6fc0", "No grupo, você é quem organiza: ingressos comprados, roteiro pronto, conta dividida no centavo. Graças a você, os planos acontecem de verdade. Às vezes vale deixar um espaço em branco no roteiro para o imprevisto."),
  papel(AVE, "O Aventureiro", "\"Bora?\"", "#3fa86a", "No grupo, você é quem tira todo mundo de casa: sugere a trilha, o lugar novo, a viagem de última hora. As melhores histórias do grupo começaram com uma ideia sua. Seus amigos agradecem (mesmo quando reclamam no caminho)."),
  papel(OUV, "O Ouvinte", "Dá para contar qualquer coisa", "#5aa0b8", "No grupo, você é quem escuta: as pessoas desabafam com você porque sabem que não vão ser julgadas. Você presta atenção de verdade, e isso é raro. Lembre que a sua história também merece ser ouvida."),
  papel(CAO, "O Caos", "Nunca tem tédio, nunca tem paz", "#c0367a", "No grupo, você é o caos: some e reaparece com uma história inacreditável, manda áudio às três da manhã e transforma uma ida à padaria numa aventura. Você é imprevisível, e o grupo ama exatamente isso."),
];

/** Combinações de cada pergunta montadas para que cada papel apareça exatamente 6 vezes. */
export const PAPEL_PERGUNTAS: Pergunta[] = [
  q("sair", "O grupo quer sair hoje. Você…", [
    [LID, "Escolho o lugar e aviso todo mundo."],
    [CON, "Dou a opinião mais sensata sobre onde ir."],
    [PAL, "Já mando uma figurinha e animo a galera."],
    [CUI, "Pergunto se todo mundo está bem para ir."],
  ]),
  q("passeio", "No passeio, você é quem…", [
    [ORG, "Comprou os ingressos com antecedência."],
    [AVE, "Sugere entrar naquela trilha sem placa."],
    [OUV, "Está ouvindo o desabafo de alguém num canto."],
    [CAO, "Some e aparece com uma história inacreditável."],
  ]),
  q("briga", "Briga no grupo. Você…", [
    [LID, "Chamo todo mundo para resolver."],
    [PAL, "Solto uma piada que quebra o gelo."],
    [ORG, "Proponho umas regras para não acontecer de novo."],
    [OUV, "Escuto os dois lados em particular."],
  ]),
  q("termino", "Um amigo terminou o namoro.", [
    [CON, "Dou o conselho que ele precisa ouvir."],
    [CUI, "Apareço com sorvete e cobertor."],
    [AVE, "Levo ele para fazer algo novo e distrair a cabeça."],
    [CAO, "Arrasto ele para uma noite que ninguém vai esquecer."],
  ]),
  q("viagem", "Viagem em grupo. Qual é a sua função?", [
    [LID, "Decidir o destino."],
    [CON, "Ponderar o que é melhor para todo mundo."],
    [ORG, "Roteiro e planilha de gastos."],
    [AVE, "Descobrir os lugares que não estão no guia."],
  ]),
  q("mensagens", "No grupo de mensagens, você…", [
    [PAL, "Manda meme o dia inteiro."],
    [CUI, "Lembra o aniversário de todo mundo."],
    [OUV, "Lê tudo e chama no privado quem está precisando."],
    [CAO, "Manda áudio de cinco minutos às três da manhã."],
  ]),
  q("surpresa", "Festa surpresa para um amigo. Você…", [
    [LID, "Coordeno todo mundo."],
    [CUI, "Garanto que o aniversariante vai se sentir amado."],
    [ORG, "Cuido da lista de convidados e do bolo."],
    [CAO, "Quase conto a surpresa."],
  ]),
  q("poder", "O seu superpoder no grupo:", [
    [CON, "Ver o que ninguém viu."],
    [PAL, "Fazer rir."],
    [AVE, "Tirar todo mundo de casa."],
    [OUV, "Fazer as pessoas se sentirem ouvidas."],
  ]),
  q("dizem", "O que dizem de você?", [
    [LID, "\"Sem você, nada sai do papel.\""],
    [CON, "\"Você sempre sabe o que dizer.\""],
    [OUV, "\"Dá para te contar qualquer coisa.\""],
    [CAO, "\"Com você nunca tem tédio, mas também nunca tem paz.\""],
  ]),
  q("estrada", "O carro quebrou no meio da estrada.", [
    [PAL, "Começo a gravar vídeos rindo da situação."],
    [CUI, "Confiro se todo mundo está bem e tem água."],
    [ORG, "Já liguei para o guincho e para o seguro."],
    [AVE, "Proponho acampar ali mesmo."],
  ]),
  q("lema", "O seu lema:", [
    [LID, "\"Vamos, eu vou na frente.\""],
    [PAL, "\"Rir é o melhor remédio.\""],
    [AVE, "\"Bora?\""],
    [CAO, "\"O que pode dar errado?\""],
  ]),
  q("madrugada", "Às duas da manhã, um amigo te liga…", [
    [CON, "Para pedir um conselho."],
    [CUI, "Porque precisa que alguém vá buscá-lo."],
    [ORG, "Porque esqueceu uma coisa e sabe que eu anotei."],
    [OUV, "Só para desabafar, e eu escuto até ele dormir."],
  ]),
];

export const PAPEL: TesteDef = {
  id: "papel",
  titulo: "Papel no grupo de amigos",
  pergunta: "Qual é o seu papel no grupo de amigos?",
  descricao: "O Líder, o Conselheiro, o Palhaço, o Cuidador, o Organizador, o Aventureiro, o Ouvinte ou o Caos: quem você é na sua roda de amigos?",
  emoji: "",
  cor: "#e0703a",
  formato: "categorias",
  grupo: "emocoes",
  usaGenero: true,
  categorias: PAPEL_CATEGORIAS,
  aviso: "Teste só para diversão, não é diagnóstico. Os textos foram escritos para o site.",
  montar: (rand) => montarCategorias(PAPEL_PERGUNTAS, rand),
  calcular: calcularSimples(PAPEL_CATEGORIAS.map((c) => c.key)),
};
