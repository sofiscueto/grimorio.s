/**
 * Teste "Qual deus nórdico seria o seu patrono?" (mitologia nórdica). Formato "categorias".
 * Perguntas originais sobre o jeito de ser: 30 perguntas × 4 opções.
 * São 20 divindades, e as combinações de cada pergunta foram montadas para que cada uma apareça exatamente 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const ODI = "odin", THO = "thor", LOK = "loki", FRE = "freya", FRI = "frigg", TYR = "tyr", BAL = "baldr", HEI = "heimdall", HEL = "hel", SKA = "skadi";
const AEG = "aegir", RAN = "ran", SIG = "sigyn", SIF = "sif", IDU = "idunn", BRA = "bragi", HOD = "hod", VID = "vidar", NJO = "njord", FRY = "freyr";

/** Ilustrações já salvas em public/images/testes/nordica/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([ODI, THO, LOK, FRE, FRI, TYR, BAL, HEI, HEL, SKA, AEG, RAN, SIG, SIF, IDU, BRA, HOD, VID, NJO, FRY]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/nordica/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

const deus = (key: string, name: string, sub: string, color: string, description: string): Categoria => ({ key, name, sub, emoji: "", color, description, imagem: imagem(key) });

export const NORDICA_CATEGORIAS: Categoria[] = [
  deus(ODI, "Odin", "O pai de todos, em busca de sabedoria", "#5a6b8a", "Seu patrono é Odin. Você busca conhecimento acima de tudo, pensa sempre vários passos à frente e está dispost{a} a abrir mão de muita coisa para entender o mundo de verdade."),
  deus(THO, "Thor", "O protetor do trovão", "#c0392b", "Seu patrono é Thor. Você é força, coragem e bom humor: defende quem ama sem pensar duas vezes, adora uma boa festa e às vezes age antes de pensar."),
  deus(LOK, "Loki", "O trapaceiro de mil ideias", "#3a8f5a", "Seu patrono é Loki. Você é espert{a}, criativ{a} e adora virar o jogo. Ninguém sabe direito o que você vai aprontar, e é isso que torna você impossível de esquecer."),
  deus(FRE, "Freya", "Amor, magia e independência", "#d4689a", "Seu patrono é Freya. Você é intens{a}, magnétic{a} e dona do próprio caminho. Ama com tudo, luta quando precisa e tem uma magia própria que encanta todo mundo."),
  deus(FRI, "Frigg", "A sabedoria silenciosa do lar", "#7a9ec0", "Seu patrono é Frigg. Você sabe mais do que fala, cuida de todos com um carinho discreto e tem uma intuição que quase nunca erra."),
  deus(TYR, "Tyr", "A coragem da justiça", "#8b5a2b", "Seu patrono é Tyr. Você é honra e coragem: faz o que é justo mesmo quando custa caro, cumpre a palavra e é a pessoa em quem todo mundo confia para decidir."),
  deus(BAL, "Baldr", "A luz que todos amam", "#e0b020", "Seu patrono é Baldr. Você é luz, bondade e otimismo. Todo mundo gosta de estar perto de você, porque você faz qualquer lugar parecer mais claro e mais leve."),
  deus(HEI, "Heimdall", "O guardião que tudo vê", "#2f8fc0", "Seu patrono é Heimdall. Você é atent{a}, paciente e [protetora|protetor|protetore]. Percebe tudo antes de todo mundo e fica de vigia para que ninguém que você ama seja pego de surpresa."),
  deus(HEL, "Hel", "Senhora dos que foram esquecidos", "#4a3a6a", "Seu patrono é Hel. Você não tem medo do lado sombrio da vida. Aceita as coisas como elas são, acolhe quem ninguém quer acolher e tem um mistério que intriga todo mundo."),
  deus(SKA, "Skadi", "A caçadora das montanhas geladas", "#8ab0d0", "Seu patrono é Skadi. Você é independente, determinad{a} e ama a liberdade. Prefere a montanha à cidade, resolve tudo com as próprias mãos e não abaixa a cabeça para ninguém."),
  deus(AEG, "Aegir", "O anfitrião do mar", "#2a7a8a", "Seu patrono é Aegir. Você é o mar em pessoa: generos{a}, intens{a} e com um coração enorme. Adora reunir todo mundo à mesa, e quando fica bravo, é tempestade."),
  deus(RAN, "Ran", "A rede do mar profundo", "#1f5a7a", "Seu patrono é Ran. Você é misterios{a} e profund{a} como o fundo do mar. Guarda segredos, coleciona o que tem valor e não solta fácil o que considera seu."),
  deus(SIG, "Sigyn", "A lealdade que não solta a mão", "#6a8a5a", "Seu patrono é Sigyn. Você é a lealdade em pessoa. Fica do lado de quem ama nos piores momentos, com uma paciência que ninguém mais teria."),
  deus(SIF, "Sif", "O ouro dos campos", "#d4a030", "Seu patrono é Sif. Você tem uma beleza tranquila e um cuidado que faz tudo florescer à sua volta. Valoriza a família, a fartura e as coisas bem feitas."),
  deus(IDU, "Idunn", "A guardiã da juventude", "#9ab040", "Seu patrono é Idunn. Você renova quem está perto: traz energia, leveza e cuidado. Com você, ninguém envelhece por dentro."),
  deus(BRA, "Bragi", "A voz da poesia", "#b0804a", "Seu patrono é Bragi. Você tem o dom das palavras. Conta histórias como ninguém, sabe consolar com uma frase e transforma qualquer momento em lembrança."),
  deus(HOD, "Hod", "A força que não precisa ver", "#6a6a7a", "Seu patrono é Hod. Você sente o mundo mais do que vê. É intuitiv{a}, calad{a} e muito mais forte do que parece, e confia no que o coração diz."),
  deus(VID, "Vidar", "O silencioso que espera a hora", "#7a5a3a", "Seu patrono é Vidar. Você fala pouco e age na hora certa. Tem uma paciência de pedra e uma força que só aparece quando é preciso, e aí ninguém segura."),
  deus(NJO, "Njord", "Ventos, mar e boa fortuna", "#3a8ab0", "Seu patrono é Njord. Você é calm{a}, negocia como ninguém e sabe para onde o vento vai soprar. Atrai fartura e gosta de paz, viagens e horizonte aberto."),
  deus(FRY, "Freyr", "Fartura, sol e paz", "#c89a30", "Seu patrono é Freyr. Você é generos{a}, pacífic{a} e traz sol para a vida de todo mundo. Seria capaz de abrir mão da própria espada por amor."),
];

export const NORDICA_PERGUNTAS: Pergunta[] = [
  q("lar", "Você ganhou uma casa em qualquer lugar do mundo. Como ela é?", [
    ["freya", "Bonita, cheia de coisas de que eu gosto, e com espaço para receber."],
    ["skadi", "Isolada, no frio, longe de tudo."],
    ["frigg", "Aconchegante, onde todo mundo da família se encontra."],
    ["heimdall", "Num lugar alto, de onde eu vejo quem chega."],
  ]),
  q("conflito", "Alguém te enfrenta de verdade. Você…", [
    ["odin", "Penso três jogadas à frente antes de responder."],
    ["tyr", "Defendo o que é justo, mesmo que eu perca algo com isso."],
    ["loki", "Mudo de lado no meio, só para ver o que acontece."],
    ["freya", "Luto com paixão, e não perdoo fácil."],
  ]),
  q("conhecimento", "O que você faria para aprender algo muito importante?", [
    ["odin", "Abriria mão de algo valioso. Saber vale o preço."],
    ["hel", "Iria até lugares de onde os outros fogem."],
    ["tyr", "Tudo, desde que eu não precise quebrar a minha palavra."],
    ["baldr", "Perguntaria com gentileza a quem sabe."],
  ]),
  q("amizade", "Como os seus amigos te veem?", [
    ["loki", "Divertid{a} e imprevisível. Nunca é chato do meu lado."],
    ["hel", "Poucas pessoas chegam perto, mas quem chega fica."],
    ["freya", "Generos{a} e intens{a}."],
    ["baldr", "Quem todo mundo gosta, e ninguém sabe bem por quê."],
  ]),
  q("grupo", "Se os seus amigos fossem uma aldeia, você seria quem…", [
    ["thor", "Resolve na força e protege todo mundo."],
    ["baldr", "Mantém a paz e é querid{a} por todos."],
    ["loki", "Causa os problemas e depois ajuda a resolver."],
    ["frigg", "Sabe o que vai acontecer, mas nem sempre conta."],
  ]),
  q("frase", "Que frase você gravaria numa pedra?", [
    ["odin", "Sabedoria custa caro."],
    ["heimdall", "Eu vejo tudo."],
    ["freya", "Eu escolho quem fica do meu lado."],
    ["tyr", "Minha palavra vale mais que qualquer coisa."],
  ]),
  q("defeito", "O que quem te ama aprendeu a perdoar em você?", [
    ["thor", "Esquento rápido e penso depois."],
    ["hel", "Pareço fri{a} demais."],
    ["freya", "Sou vaidos{a} e possessiv{a}."],
    ["heimdall", "Desconfio de tudo e de todos."],
  ]),
  q("presente", "É aniversário de alguém importante. O que você dá?", [
    ["thor", "Algo resistente, que dure para sempre."],
    ["skadi", "Uma aventura ao ar livre."],
    ["frigg", "Algo feito à mão, com amor."],
    ["baldr", "Um abraço e um dia ensolarado juntos."],
  ]),
  q("problema", "Um problema grande aparece. Você…", [
    ["odin", "Viajo, observo e pergunto até entender tudo."],
    ["skadi", "Resolvo por conta própria, do meu jeito."],
    ["loki", "Encontro um atalho que ninguém pensou."],
    ["tyr", "Faço o sacrifício que ninguém mais quer fazer."],
  ]),
  q("noite", "Uma noite livre. O que você faz?", [
    ["thor", "Saio para comer e beber com os amigos."],
    ["skadi", "Caminho sozinh{a} no frio."],
    ["baldr", "Fico em casa, tranquil{a}, com quem eu amo."],
    ["hel", "Leio algo sombrio à luz de vela."],
  ]),
  q("elogio", "Chegou um bilhete anônimo para você. O que você queria que estivesse escrito?", [
    ["loki", "Você é a pessoa mais esperta que eu conheço."],
    ["hel", "Você não tem medo do que os outros têm."],
    ["tyr", "Você é a pessoa mais honrada que eu conheço."],
    ["baldr", "Você ilumina qualquer lugar."],
  ]),
  q("sonho", "Como seria a vida perfeita para você?", [
    ["loki", "Que me aceitem como sou, com bagunça e tudo."],
    ["skadi", "Viver longe, livre, sem ninguém me dizer o que fazer."],
    ["frigg", "Proteger os meus de qualquer destino ruim."],
    ["tyr", "Viver num mundo justo."],
  ]),
  q("estacao", "Qual época do ano combina com você?", [
    ["thor", "O verão com tempestade de fim de tarde."],
    ["skadi", "O inverno mais rigoroso."],
    ["frigg", "O outono, com cheiro de comida em casa."],
    ["heimdall", "Qualquer uma. Estou sempre atent{a}."],
  ]),
  q("papel", "Qual é o seu papel na família?", [
    ["odin", "Quem decide os rumos, mesmo que ninguém concorde."],
    ["heimdall", "Quem fica de guarda e avisa do perigo."],
    ["thor", "Quem defende todo mundo."],
    ["frigg", "Quem segura a família unida."],
  ]),
  q("medo", "Que destino você nunca aceitaria?", [
    ["odin", "Não conseguir impedir o fim, mesmo sabendo que ele vem."],
    ["hel", "Ser julgad{a} pela minha aparência."],
    ["freya", "Perder quem eu amo para sempre."],
    ["heimdall", "Piscar e perder o momento mais importante."],
  ]),
  q("mar", "O que o mar desperta em você?", [
    [AEG, "Vontade de reunir todo mundo numa festa na beira da praia."],
    [RAN, "Curiosidade pelo que está escondido lá no fundo."],
    [SIG, "Calma. Fico horas olhando, sem pressa de ir embora."],
    [SIF, "Saudade de casa e de quem me espera."],
  ]),
  q("talento", "Qual é o seu talento escondido?", [
    [IDU, "Deixar qualquer pessoa mais animada e cheia de energia."],
    [BRA, "Contar uma história de um jeito que ninguém esquece."],
    [HOD, "Perceber o que alguém sente sem que diga nada."],
    [VID, "Esperar a hora certa, sem pressa nenhuma."],
  ]),
  q("viagem", "Como é a sua viagem perfeita?", [
    [NJO, "De barco, parando em cada porto pelo caminho."],
    [FRY, "Num campo ensolarado, com comida boa e gente querida."],
    [AEG, "Qualquer lugar, desde que tenha um banquete no fim."],
    [RAN, "Mergulhando num lugar que quase ninguém conhece."],
  ]),
  q("cuidado", "Como você cuida de quem ama?", [
    [SIG, "Fico do lado, mesmo nos piores momentos."],
    [SIF, "Deixo a casa bonita e acolhedora para todo mundo."],
    [IDU, "Faço questão de que todos se sintam bem e com saúde."],
    [BRA, "Com palavras: escrevo, falo e faço a pessoa se sentir especial."],
  ]),
  q("silencio", "O que o silêncio significa para você?", [
    [HOD, "É quando eu consigo ouvir de verdade."],
    [VID, "É a minha forma de me preparar."],
    [NJO, "É o vento parado antes da mudança."],
    [FRY, "É paz. E paz é tudo o que eu quero."],
  ]),
  q("festa", "Numa festa, você é quem…", [
    [AEG, "Organizou tudo e não deixa faltar nada."],
    [RAN, "Fica num canto observando e guardando segredos."],
    [SIG, "Fica perto de quem não está se sentindo bem."],
    [SIF, "Chega arrumad{a} e chama a atenção sem esforço."],
  ]),
  q("manha", "Como começa a sua manhã ideal?", [
    [IDU, "Com frutas frescas e uma caminhada no jardim."],
    [BRA, "Lendo ou escrevendo alguma coisa."],
    [HOD, "Sem pressa, sentindo o cheiro do café antes de abrir os olhos."],
    [VID, "Em silêncio, fazendo exercício sozinh{a}."],
  ]),
  q("dinheiro", "O que você faz quando sobra dinheiro?", [
    [NJO, "Invisto. Dinheiro parado é vento desperdiçado."],
    [FRY, "Divido com quem precisa."],
    [AEG, "Faço um jantar enorme para os amigos."],
    [RAN, "Guardo. O que é meu fica comigo."],
  ]),
  q("erro", "Alguém que você ama errou feio. Você…", [
    [SIG, "Continuo do lado, por mais difícil que seja."],
    [SIF, "Perdoo, mas deixo claro que me magoou."],
    [IDU, "Ajudo a pessoa a recomeçar do zero."],
    [BRA, "Converso até a gente entender o que aconteceu."],
  ]),
  q("injustica", "Diante de uma injustiça, você…", [
    [HOD, "Sinto antes de qualquer um que algo está errado."],
    [VID, "Não digo nada agora, mas não esqueço."],
    [NJO, "Negocio uma saída em que todo mundo ganhe."],
    [FRY, "Abro mão do que for preciso para trazer a paz de volta."],
  ]),
  q("lugar", "Que lugar combina mais com você?", [
    [AEG, "Um salão enorme com uma mesa comprida."],
    [RAN, "Uma caverna no fundo do mar, cheia de tesouros."],
    [SIG, "Qualquer lugar simples, desde que eu esteja com quem amo."],
    [SIF, "Uma casa no meio de um campo dourado."],
  ]),
  q("ganhar", "Que presente você gostaria de ganhar?", [
    [IDU, "Uma árvore frutífera para plantar."],
    [BRA, "Um caderno bonito para escrever."],
    [HOD, "Uma música que me faça fechar os olhos."],
    [VID, "Um bom par de botas para aguentar qualquer caminho."],
  ]),
  q("tempo", "Que tempo lá fora deixa você feliz?", [
    [NJO, "Vento forte e céu limpo."],
    [FRY, "Sol quente depois da chuva."],
    [AEG, "Mar agitado, com ondas altas."],
    [RAN, "Neblina sobre a água."],
  ]),
  q("conselho", "Que conselho você mais dá?", [
    [SIG, "Não desista de quem você ama."],
    [SIF, "Cuide de você, que o resto vem."],
    [IDU, "Nunca é tarde para recomeçar."],
    [BRA, "Fale o que sente. Palavras curam."],
  ]),
  q("fim", "Se o mundo estivesse acabando, você…", [
    [HOD, "Confiaria no que sinto, mesmo sem enxergar a saída."],
    [VID, "Estaria pront{a}. Esperei a vida toda por esse momento."],
    [NJO, "Pegaria um barco e levaria todo mundo que coubesse."],
    [FRY, "Plantaria uma semente para o mundo que vem depois."],
  ]),
];

export const NORDICA: TesteDef = {
  id: "nordica",
  titulo: "Mitologia nórdica",
  pergunta: "Qual deus nórdico seria o seu patrono?",
  descricao: "Odin, Thor, Loki, Freya, Hel, Heimdall e mais 14 divindades: descubra quem dos deuses nórdicos olharia por você.",
  emoji: "",
  cor: "#4a6a9a",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: NORDICA_CATEGORIAS,
  aviso: "Inspirado na mitologia nórdica antiga, não nos filmes da Marvel; é só uma brincadeira.",
  montar: (rand) => montarCategorias(NORDICA_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, NORDICA_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
