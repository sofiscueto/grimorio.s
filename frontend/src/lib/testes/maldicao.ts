/**
 * Teste "Qual seria a sua maldição e a sua bênção?" Formato "categorias", com dois resultados (TesteDef.par).
 * Perguntas originais: 8 perguntas sobre maldições e 8 sobre bênçãos, 4 opções cada.
 * Cada maldição e cada bênção aparece exatamente 4 vezes; cada lista é contada à parte (ver calcularPar).
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { montarCategorias, type Pergunta, type TesteDef } from "./comum";
import { calcularPar, fabricaResultado, perguntaSimples as q } from "./simples";

// maldições
const M_SON = "m-sono", M_VER = "m-verdade", M_SOR = "m-sorte", M_ESQ = "m-esquecimento";
const M_ESP = "m-espelho", M_PRE = "m-pressa", M_SOL = "m-solidao", M_SEN = "m-sentir";
// bênçãos
const B_SOR = "b-sorte", B_ENC = "b-encanto", B_CUR = "b-cura", B_SAB = "b-sabedoria";
const B_VOZ = "b-voz", B_JUV = "b-juventude", B_ANI = "b-animais", B_COR = "b-coragem";

/** Ilustrações já salvas em public/images/testes/maldicao/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["m-sono", "m-verdade", "m-sorte", "m-esquecimento", "m-espelho", "m-pressa", "m-solidao", "m-sentir", "b-sorte", "b-encanto", "b-cura", "b-sabedoria", "b-voz", "b-juventude", "b-animais", "b-coragem"]);
const item = fabricaResultado("maldicao", IMAGENS);

const ESCURO = "#5a2a6a", CLARO = "#e0b040";

export const MALDICOES = [
  item(M_SON, "Sono eterno", "Maldição", ESCURO, "A sua maldição seria dormir sem hora para acordar. Combina com você, que ama uma cama, adia o despertador e acha que um cochilo resolve tudo. Pelo menos os sonhos seriam ótimos."),
  item(M_VER, "Só falar a verdade", "Maldição", ESCURO, "A sua maldição seria não conseguir mentir nunca, nem para dizer que gostou do presente. Para alguém sincer{a} como você, metade do caminho já está feito; o difícil seria o resto."),
  item(M_SOR, "Azar no jogo", "Maldição", ESCURO, "A sua maldição seria perder em todos os jogos, apostas e sorteios. Logo você, que adora uma competição. Talvez seja o universo dizendo que a sua sorte está no amor."),
  item(M_ESQ, "Esquecer tudo", "Maldição", ESCURO, "A sua maldição seria esquecer tudo ao fim de cada dia. Para quem vive no presente como você, não seria tão terrível: cada dia ia parecer novinho em folha."),
  item(M_ESP, "Sem reflexo", "Maldição", ESCURO, "A sua maldição seria não aparecer em espelhos nem em fotos. Logo você, que adora registrar cada momento (e se arrumar para isso). Os amigos teriam que te descrever para a posteridade."),
  item(M_PRE, "Pressa eterna", "Maldição", ESCURO, "A sua maldição seria nunca conseguir desacelerar: tudo correndo, sempre atrasad{a} para alguma coisa. Para quem já vive a mil, seria só aumentar um pouquinho o volume."),
  item(M_SOL, "Torre isolada", "Maldição", ESCURO, "A sua maldição seria viver numa torre, longe de todo mundo. Pesado para quem ama gente por perto como você, mas, conhecendo você, daria um jeito de fazer amigos pela janela."),
  item(M_SEN, "Sentir tudo em dobro", "Maldição", ESCURO, "A sua maldição seria sentir todas as emoções em dobro: alegria, saudade, raiva, tudo. Para um coração intenso como o seu, isso é quase o dia a dia. Pelo menos as alegrias também dobram."),
];

export const BENCAOS = [
  item(B_SOR, "Sorte no caminho", "Bênção", CLARO, "A sua bênção seria a sorte: portas que se abrem, encontros na hora certa, a vaga bem na frente. Você já atrai coisas boas com o seu jeito; a magia só deixaria isso oficial."),
  item(B_ENC, "Encanto", "Bênção", CLARO, "A sua bênção seria o encanto: todo mundo se sentiria bem perto de você. Não é tão diferente do que já acontece, mas aí ninguém resistiria mesmo."),
  item(B_CUR, "Mãos que curam", "Bênção", CLARO, "A sua bênção seria curar: bastaria um toque para aliviar uma dor. Faz sentido para alguém que já cuida dos outros como você."),
  item(B_SAB, "Sabedoria", "Bênção", CLARO, "A sua bênção seria a sabedoria: saber sempre o melhor caminho e o conselho certo. As pessoas já te procuram para isso; com a magia, você nunca erraria."),
  item(B_VOZ, "Voz encantada", "Bênção", CLARO, "A sua bênção seria uma voz que encanta: quando você falasse ou cantasse, o mundo pararia para ouvir. Perfeito para quem ama se expressar."),
  item(B_JUV, "Juventude eterna", "Bênção", CLARO, "A sua bênção seria a juventude eterna: energia e brilho que nunca acabam. Combina com o seu espírito, que já não envelhece nunca."),
  item(B_ANI, "Falar com os animais", "Bênção", CLARO, "A sua bênção seria falar com os animais: gatos, cachorros, passarinhos, todos seriam seus confidentes. Faz sentido para um coração que acolhe todo mundo, de duas ou de quatro patas."),
  item(B_COR, "Coragem sem fim", "Bênção", CLARO, "A sua bênção seria a coragem sem fim: nenhum medo te pararia. Você já é mais corajos{a} do que imagina; a magia só tiraria a dúvida do caminho."),
];

/** As 8 perguntas de maldição e as 8 de bênção: cada uma aparece exatamente 4 vezes. */
export const MALDICAO_PERGUNTAS: Pergunta[] = [
  q("m-fraqueza", "Seja sincer{a}: qual é o seu ponto fraco?", [
    [M_SON, "Não consigo sair da cama."],
    [M_VER, "Não sei disfarçar o que penso."],
    [M_SOR, "Sou péssim{a} [perdedora|perdedor|perdedore]."],
    [M_ESQ, "Esqueço tudo: chaves, datas, nomes."],
  ]),
  q("m-reclamam", "Do que as pessoas mais reclamam em você?", [
    [M_ESP, "\"Você demora horas para se arrumar.\""],
    [M_PRE, "\"Você está sempre correndo.\""],
    [M_SOL, "\"Você some quando quer ficar na sua.\""],
    [M_SEN, "\"Você leva tudo muito a sério.\""],
  ]),
  q("m-domingo", "O que estraga o seu domingo?", [
    [M_SON, "Ter que acordar cedo."],
    [M_SOR, "Perder no jogo de tabuleiro."],
    [M_ESP, "Um dia de cabelo ruim."],
    [M_SOL, "Ficar sem ninguém para conversar."],
  ]),
  q("m-segredo", "Um segredo seu:", [
    [M_VER, "Já fui sincer{a} demais e magoei alguém."],
    [M_ESQ, "Já esqueci um aniversário importante."],
    [M_PRE, "Nunca termino uma série: sempre pulo para a próxima."],
    [M_SEN, "Choro em comercial de margarina."],
  ]),
  q("m-bruxa", "Uma bruxa ofendida vai te amaldiçoar. Qual destino você aceitaria?", [
    [M_SON, "Dormir cem anos."],
    [M_VER, "Nunca mais mentir."],
    [M_ESP, "Sumir de todas as fotos."],
    [M_PRE, "Nunca mais conseguir ficar paradinh{a}."],
  ]),
  q("m-medo", "Qual destes pesadelos seria o pior?", [
    [M_SOR, "Perder tudo numa aposta."],
    [M_ESQ, "Esquecer quem eu amo."],
    [M_SOL, "A solidão."],
    [M_SEN, "Sentir demais e não aguentar."],
  ]),
  q("m-defeito", "Qual defeito é mais seu?", [
    [M_SON, "Preguiça."],
    [M_ESQ, "Distração."],
    [M_ESP, "Vaidade."],
    [M_SEN, "Drama."],
  ]),
  q("m-conto", "Qual personagem de conto de fadas tem a sua sina?", [
    [M_VER, "O espelho que só diz a verdade."],
    [M_SOR, "Quem sempre tira a carta errada."],
    [M_PRE, "O coelho que vive atrasado."],
    [M_SOL, "A princesa trancada na torre."],
  ]),
  q("b-fada", "Uma fada madrinha aparece. O que você pede?", [
    [B_SOR, "Que tudo dê certo."],
    [B_ENC, "Que todo mundo goste de mim."],
    [B_CUR, "Poder ajudar quem está doente."],
    [B_SAB, "Saber sempre o que fazer."],
  ]),
  q("b-talento", "Que talento você queria ter?", [
    [B_VOZ, "Cantar lindamente."],
    [B_JUV, "Ter energia infinita."],
    [B_ANI, "Entender o meu bicho de estimação."],
    [B_COR, "Não ter medo de nada."],
  ]),
  q("b-elogio", "Qual elogio te deixa nas nuvens?", [
    [B_SOR, "\"Tudo dá certo para você!\""],
    [B_CUR, "\"Você me fez sentir melhor.\""],
    [B_VOZ, "\"Amo ouvir você falar.\""],
    [B_ANI, "\"Os bichos te adoram.\""],
  ]),
  q("b-dom", "Qual dom você já tem um pouquinho?", [
    [B_ENC, "Fazer amizade em qualquer lugar."],
    [B_SAB, "Dar bons conselhos."],
    [B_JUV, "Parecer mais nov{a} do que sou."],
    [B_COR, "Encarar o que dá medo."],
  ]),
  q("b-reino", "No reino encantado, você seria…", [
    [B_SOR, "Quem achou o trevo de quatro folhas."],
    [B_ENC, "Quem encantou a corte inteira."],
    [B_VOZ, "Quem cantava na torre."],
    [B_JUV, "Quem bebeu da fonte da juventude."],
  ]),
  q("b-ajudar", "Como você mais gosta de ajudar?", [
    [B_CUR, "Cuidando."],
    [B_SAB, "Aconselhando."],
    [B_ANI, "Resgatando bichinhos."],
    [B_COR, "Defendendo."],
  ]),
  q("b-desejo", "Um desejo para a vida:", [
    [B_SOR, "Nunca faltar nada."],
    [B_SAB, "Entender o mundo."],
    [B_JUV, "Aproveitar cada fase como se fosse a primeira."],
    [B_COR, "Viver sem medo."],
  ]),
  q("b-lugar", "Domingo livre. Onde a gente te encontra?", [
    [B_ENC, "Numa festa cheia de gente."],
    [B_CUR, "Cuidando de alguém em casa."],
    [B_VOZ, "No palco ou num karaokê."],
    [B_ANI, "Num sítio cheio de bichos."],
  ]),
];

const M_KEYS = MALDICOES.map((c) => c.key), B_KEYS = BENCAOS.map((c) => c.key);

export const MALDICAO: TesteDef = {
  id: "maldicao",
  titulo: "Maldição ou bênção",
  pergunta: "Qual seria a sua maldição e a sua bênção?",
  descricao: "Toda história encantada tem as duas: descubra o feitiço que cairia sobre você e o dom que uma fada te daria.",
  emoji: "",
  cor: "#5a2a6a",
  formato: "categorias",
  grupo: "mistico",
  usaGenero: true,
  categorias: [...MALDICOES, ...BENCAOS],
  par: { rotulos: ["Sua maldição", "Sua bênção"], grupos: [M_KEYS, B_KEYS] },
  aviso: "Inspirado nos contos de fadas; é só uma brincadeira, nenhuma maldição de verdade.",
  montar: (rand) => montarCategorias(MALDICAO_PERGUNTAS, rand),
  calcular: calcularPar(M_KEYS, B_KEYS),
};
