/**
 * Teste "Qual é a sua estética?". Formato "categorias".
 * Perguntas originais sobre gostos e jeito de ser: 30 perguntas × 4 opções.
 * São 30 estéticas, e as combinações de cada pergunta foram montadas para que cada uma apareça exatamente 4 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const DAR = "dark-academia", LIG = "light-academia", COQ = "coquette", COT = "cottagecore", GRU = "grunge";
const Y2K = "y2k", CLE = "clean-girl", FAI = "fairycore", OLD = "old-money", ALT = "alt";
const GOT = "gothic", VIN = "vintage", PRI = "princesscore", ANG = "angelcore", MER = "mermaidcore";
const BAL = "balletcore", CYB = "cybercore", DRE = "dreamcore", COW = "cowgirl", KAW = "kawaii";
const DFA = "dark-fairycore", MOB = "mob-wife", IND = "indie-sleaze", STR = "streetwear", BLO = "blokecore";
const OFF = "office-siren", ROM = "romancore", NOR = "normcore", GOR = "gorpcore", FGR = "fairy-grunge";

/** Ilustrações já salvas em public/images/testes/estetica/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([
  DAR, LIG, COQ, COT, GRU, Y2K, CLE, FAI, OLD, ALT,
  GOT, VIN, PRI, ANG, MER, BAL, CYB, DRE, COW, KAW,
  DFA, MOB, IND, STR, BLO, OFF, ROM, NOR, GOR, FGR,
]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/estetica/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

const cat = (key: string, name: string, sub: string, color: string, description: string): Categoria => ({
  key,
  imagem: imagem(key),
  name,
  sub,
  emoji: "",
  color,
  description,
});

export const ESTETICA_CATEGORIAS: Categoria[] = [
  cat(DAR, "Dark Academia", "Livros antigos, velas e mistério", "#5a3a2a",
    "Você ama bibliotecas antigas, poesia, café forte e dias nublados. Tem uma alma intens{a} e curiosa, adora um mistério e se veste como quem saiu de um romance clássico."),
  cat(LIG, "Light Academia", "Estudo ao sol e otimismo", "#d9b878",
    "Você ama aprender, mas do jeito leve: livros num parque, museus, tons de bege e muita luz natural. Curios{a} e otimista, acredita que conhecimento e beleza andam juntos."),
  cat(COQ, "Coquette", "Laços, romance e delicadeza", "#f2a0b8",
    "Você é romance, delicadeza e um charme todo seu. Ama laços, tons de rosa, cartas de amor e pequenos detalhes que deixam a vida mais bonita."),
  cat(COT, "Cottagecore", "Vida simples no campo", "#7a9a4a",
    "Você sonha com uma casinha no campo, pão caseiro, horta e flores na janela. Calm{a} e [acolhedora|acolhedor|acolhedore], encontra felicidade nas coisas simples e feitas à mão."),
  cat(GRU, "Grunge", "Flanela, guitarra e atitude", "#5a5a4a",
    "Você não liga para regras de moda: flanela, coturno, jeans rasgado e uma boa guitarra distorcida. Autêntic{a} e meio rebelde, prefere ser de verdade a ser perfeit{a}."),
  cat(Y2K, "Y2K", "Brilho, cor e anos 2000", "#c05ae0",
    "Você é brilho, cor e nostalgia dos anos 2000: glitter, óculos coloridos, celular de flip e muito pop. Divertid{a} e sem medo de exagerar, transforma qualquer dia numa festa."),
  cat(CLE, "Clean Girl", "Simples, cuidado e sem esforço aparente", "#c9b8a0",
    "Você gosta do simples bem feito: rotina de cuidados, roupas neutras, cabelo arrumado e aquela aparência de quem acordou pront{a}. Organizad{a} e tranquil{a}, valoriza o bem-estar."),
  cat(FAI, "Fairycore", "Magia, floresta e brilho de fada", "#8ac0a0",
    "Você acredita um pouquinho em magia: ama flores, cogumelos, asas de borboleta e luzinhas na floresta. [Sonhadora|Sonhador|Sonhadore] e sensível, enxerga encanto onde os outros só veem mato."),
  cat(OLD, "Old Money", "Elegância clássica e discreta", "#2f4f6a",
    "Você é elegância discreta: peças clássicas, tons neutros, tênis branco e um ar de quem passa as férias velejando. Não precisa de logo para mostrar bom gosto."),
  cat(ALT, "Alt", "Do contra, com estilo próprio", "#3a2a4a",
    "Você tem um estilo que não cabe em rótulo: preto, correntes, cabelo colorido, maquiagem marcante. Autêntic{a} e criativ{a}, transforma o diferente em identidade."),
  cat(GOT, "Gothic", "Rosas escuras, velas e drama", "#4a1a2a",
    "Você se sente em casa entre rosas escuras, velas, veludo e catedrais antigas. Intens{a} e misterios{a}, encontra beleza no sombrio e não tem medo do lado escuro das coisas."),
  cat(VIN, "Vintage", "Memórias, brechós e outras décadas", "#9a6a4a",
    "Você parece ter nascido na década errada: ama câmeras antigas, discos, fotos amareladas e achados de brechó. Nostálgic{a} e [cheia|cheio|cheie] de histórias, sabe que o que é antigo tem alma."),
  cat(PRI, "Princesscore", "Coroas, bailes e contos de fadas", "#e0a8c8",
    "Você vive o seu próprio conto de fadas: tiaras, vestidos rodados, pérolas e um final feliz no horizonte. Gentil e [sonhadora|sonhador|sonhadore], acredita que todo dia pode ter um pouco de magia."),
  cat(ANG, "Angelcore", "Asas, pérolas e luz", "#e8dcc0",
    "Você é luz, leveza e tons claros: asas, pérolas, nuvens e brilho suave. Doce e [protetora|protetor|protetore], tem um jeito de deixar todo mundo à sua volta mais em paz."),
  cat(MER, "Mermaidcore", "Conchas, pérolas e o fundo do mar", "#6ab8b8",
    "Você pertence ao mar: conchas, pérolas, tons de turquesa e tudo que brilha como escamas. Livre e [encantadora|encantador|encantadore], sente que a água leva embora qualquer preocupação."),
  cat(BAL, "Balletcore", "Sapatilhas, tule e graça", "#f0c0c8",
    "Você é graça e disciplina: sapatilhas de ponta, tule, laços de cetim e coque bem feito. Delicad{a} por fora e forte por dentro, transforma esforço em leveza."),
  cat(CYB, "Cybercore", "Cromo, neon e futuro", "#7a8ae0",
    "Você mora no futuro: cromo, hologramas, luzes neon e tecnologia por toda parte. Criativ{a} e ligad{a} em tudo que é novo, enxerga o mundo como um grande código a desvendar."),
  cat(DRE, "Dreamcore", "Lua, nuvens e sonhos estranhos", "#a898d8",
    "Você vive entre o sono e a vigília: luas, nuvens, céus cor-de-rosa e lugares que parecem saídos de um sonho. [Sonhadora|Sonhador|Sonhadore] e um pouco misterios{a}, sente saudade de lugares onde nunca esteve."),
  cat(COW, "Cowgirl", "Botas, chapéu e estrada", "#a8683a",
    "Você é botas de couro, chapéu, música country e pôr do sol na estrada. Livre e corajos{a}, prefere o céu aberto do campo a qualquer cidade grande."),
  cat(KAW, "Kawaii", "Fofura, laços e cores pastel", "#f5a8c8",
    "Você é fofura sem vergonha nenhuma: tons pastel, bichinhos, adesivos e bolsinhas em forma de coração. Alegre e carinhos{a}, deixa qualquer lugar mais doce."),
  cat(DFA, "Dark Fairycore", "Magia sombria na floresta", "#4a3a6a",
    "Você é a fada que aparece à noite: cogumelos, mariposas, roxo escuro e luzinhas na floresta sombria. Misterios{a} e [encantadora|encantador|encantadore], mostra que a magia também tem um lado escuro."),
  cat(MOB, "Mob Wife", "Pelúcia, ouro e batom vermelho", "#8a5a2a",
    "Você é presença: casaco de pelúcia, correntes douradas, batom vermelho e muita personalidade. Leal e poderos{a}, protege quem ama e não deixa ninguém passar por cima."),
  cat(IND, "Indie Sleaze", "Flash, festa e caos estiloso", "#6a4a7a",
    "Você é câmera digital com flash, óculos escuros à noite e festa até o sol nascer. Espontâne{a} e meio caótic{a}, transforma qualquer noite numa história para contar."),
  cat(STR, "Streetwear", "Tênis, boné e cultura da rua", "#8a6a4a",
    "Você é tênis raro, boné, moletom largo e correntinha. Antenad{a} e estilos{a}, conhece as tendências antes de todo mundo e faz da rua a sua passarela."),
  cat(BLO, "Blokecore", "Camisa de time e bola no pé", "#3a6a4a",
    "Você é camisa de time retrô, chuteira e jogo com os amigos. [Parceira|Parceiro|Parceire] e [torcedora|torcedor|torcedore] de coração, sabe que o melhor estilo é aquele que vem da arquibancada."),
  cat(OFF, "Office Siren", "Elegância de escritório e poder", "#2a2a3a",
    "Você é bolsa estruturada, óculos de armação fina, caneta bonita e um olhar que comanda a sala. Determinad{a} e elegante, faz o trabalho parecer o lugar mais estiloso do mundo."),
  cat(ROM, "Romancore", "Cartas, rosas e amor eterno", "#b03a4a",
    "Você é cartas de amor, rosas vermelhas e medalhões com fotos guardadas. [Apaixonada|Apaixonado|Apaixonade] e intens{a}, acredita em grandes amores e em gestos que ficam para sempre."),
  cat(NOR, "Normcore", "O básico bem feito", "#a8a8a0",
    "Você é camiseta branca, tênis limpo e um relógio simples. Prátic{a} e tranquil{a}, não precisa chamar atenção: sabe que o básico, bem feito, nunca erra."),
  cat(GOR, "Gorpcore", "Trilha, mochila e natureza", "#5a7a3a",
    "Você é mochila nas costas, bússola, bota de trilha e montanha no horizonte. [Aventureira|Aventureiro|Aventureire] e prátic{a}, se sente mais viv{a} no meio da natureza."),
  cat(FGR, "Fairy Grunge", "Asas rasgadas e atitude", "#6a5a7a",
    "Você é a fada que cansou de ser fofa: asas rasgadas, choker, flores roxas e cristais. Sensível e rebelde ao mesmo tempo, mistura magia com atitude do seu jeito."),
];

export const ESTETICA_PERGUNTAS: Pergunta[] = [
  q("tarde", "Uma tarde perfeita é…", [
    [DAR, "Numa biblioteca antiga num dia de chuva."],
    [COT, "Fazendo pão e cuidando da horta."],
    [MER, "Na praia, catando conchas até o sol se pôr."],
    [STR, "Rodando a cidade com os amigos atrás de tênis novos."],
  ]),
  q("roupa", "A peça que não sai do seu armário:", [
    [LIG, "Uma camisa de linho clara."],
    [GRU, "Uma camisa de flanela."],
    [BLO, "Uma camisa de time retrô."],
    [OFF, "Uma saia lápis com camisa social."],
  ]),
  q("musica", "O que está tocando nos seus fones?", [
    [COQ, "Uma balada romântica e melancólica."],
    [Y2K, "Pop dos anos 2000, bem alto."],
    [IND, "Indie rock de festa, cheio de guitarra."],
    [COW, "Country para cantar no carro."],
  ]),
  q("quarto", "Seu quarto ideal tem…", [
    [CLE, "Tudo branco, bege e organizado."],
    [KAW, "Pelúcias, adesivos e tudo em tons pastel."],
    [GOT, "Velas, veludo vermelho e um candelabro."],
    [CYB, "Luzes neon, telas e muita tecnologia."],
  ]),
  q("bebida", "Qual bebida é a sua cara?", [
    [GRU, "Café preto, sem frescura."],
    [CLE, "Um latte gelado ou um matcha."],
    [FAI, "Chá de flores."],
    [MOB, "Um martíni numa taça elegante."],
  ]),
  q("fds", "Seu fim de semana ideal:", [
    [GOR, "Trilha e acampamento na montanha."],
    [OLD, "Um clube, um barco ou uma casa de praia."],
    [NOR, "Série no sofá, de moletom, com pipoca."],
    [BAL, "Uma aula de dança e depois um café."],
  ]),
  q("acessorio", "O acessório que você mais usa:", [
    [CLE, "Brinco de argola dourado."],
    [OLD, "Relógio clássico."],
    [ALT, "Choker e muitos anéis."],
    [MOB, "Óculos escuros enormes e correntes douradas."],
  ]),
  q("filme", "Que tipo de filme você escolhe?", [
    [FAI, "Uma animação mágica."],
    [ALT, "Um terror cult."],
    [PRI, "Um conto de fadas com princesa e baile."],
    [DRE, "Um filme estranho, que parece um sonho."],
  ]),
  q("viagem", "Para onde você viajaria?", [
    [OLD, "Para a costa da Itália, num iate."],
    [LIG, "Para Florença, visitar museus."],
    [COW, "Para um rancho no interior, cheio de cavalos."],
    [GOR, "Para a Patagônia, de mochila nas costas."],
  ]),
  q("rede", "Seu perfil nas redes tem…", [
    [ALT, "Fotos em preto e branco e muita atitude."],
    [COQ, "Laços, flores e filtros rosados."],
    [IND, "Fotos de festa tiradas com flash de câmera digital."],
    [ROM, "Pôr do sol, flores e trechos de poemas de amor."],
  ]),
  q("hobby", "Um hobby que você amaria ter:", [
    [DAR, "Escrever poesia à luz de velas."],
    [Y2K, "Fazer pulseirinhas de miçanga."],
    [VIN, "Garimpar brechós e antiquários."],
    [BAL, "Fazer balé."],
  ]),
  q("cor", "Qual paleta é mais você?", [
    [COQ, "Rosa-claro, branco e vermelho."],
    [COT, "Verde, creme e marrom."],
    [MER, "Turquesa, lilás e perolado."],
    [CYB, "Prata, preto e azul neon."],
  ]),
  q("sapato", "Qual sapato você escolhe?", [
    [COT, "Sapatilha de tecido florido."],
    [GRU, "Coturno surrado."],
    [COW, "Bota de cowboy bordada."],
    [STR, "Um tênis de edição limitada."],
  ]),
  q("frase", "Qual frase combina com você?", [
    [GRU, "Eu sou do jeito que eu sou."],
    [Y2K, "Mais é mais."],
    [NOR, "O básico nunca erra."],
    [MOB, "Mexeu com os meus, mexeu comigo."],
  ]),
  q("presente", "O presente perfeito:", [
    [FAI, "Um colar de cristal."],
    [LIG, "Um livro clássico com capa linda."],
    [VIN, "Uma câmera antiga de filme."],
    [ANG, "Um colar de pérolas."],
  ]),
  q("lugar", "Um lugar onde você se sente em casa:", [
    [GOT, "Uma catedral antiga, à meia-luz."],
    [ANG, "Um lugar claro, silencioso e cheio de luz."],
    [MER, "Qualquer lugar perto do mar."],
    [DFA, "Uma floresta escura, cheia de cogumelos, à noite."],
  ]),
  q("poder", "Se pudesse ter um poder, seria…", [
    [DRE, "Entrar nos sonhos dos outros."],
    [CYB, "Controlar qualquer máquina."],
    [ANG, "Curar as pessoas."],
    [DFA, "Comandar as criaturas da noite."],
  ]),
  q("festa", "A festa ideal:", [
    [IND, "Um apartamento lotado, até o sol nascer."],
    [PRI, "Um baile de gala, de roupa longa."],
    [KAW, "Uma festa temática fofa, cheia de docinhos."],
    [BLO, "Ver o jogo no bar com a galera."],
  ]),
  q("trabalho", "O emprego dos sonhos:", [
    [OFF, "Comandar uma grande empresa."],
    [VIN, "Ter uma loja de discos antigos."],
    [GOR, "Ser guia de montanha."],
    [ROM, "Escrever romances."],
  ]),
  q("visual", "Seu visual de todo dia:", [
    [NOR, "Jeans, camiseta branca e tênis."],
    [ALT, "Tudo preto e delineado forte."],
    [FGR, "Saia de tule, meia-calça rasgada e coturno."],
    [STR, "Moletom largo, boné e tênis."],
  ]),
  q("animal", "Um animal que combina com você:", [
    [KAW, "Um coelhinho."],
    [COW, "Um cavalo."],
    [GOT, "Um morcego."],
    [FGR, "Uma mariposa."],
  ]),
  q("comida", "Uma comida que é a sua cara:", [
    [KAW, "Mochi colorido."],
    [BLO, "Salgado de estádio no intervalo do jogo."],
    [MOB, "Macarrão com muito molho, como o da nonna."],
    [NOR, "O de sempre, sem inventar."],
  ]),
  q("bolsa", "Algo que nunca falta na sua bolsa:", [
    [OFF, "Agenda e uma caneta bonita."],
    [IND, "Uma câmera digital antiga."],
    [GOR, "Garrafa d'água e um canivete."],
    [OLD, "Óculos de sol de grife e um lenço de seda."],
  ]),
  q("clima", "Seu clima preferido:", [
    [DAR, "Um dia nublado e frio."],
    [DRE, "Um entardecer de céu rosa e roxo."],
    [ANG, "Uma manhã de sol com nuvens fofas."],
    [FGR, "Uma noite de neblina."],
  ]),
  q("historia", "Que tipo de história você mais gosta?", [
    [ROM, "Um romance de época."],
    [PRI, "Um conto de fadas."],
    [DFA, "Uma lenda sombria de bruxas e fadas."],
    [CYB, "Uma ficção científica no futuro."],
  ]),
  q("cheiro", "Um cheiro que é a sua cara:", [
    [ROM, "Rosas."],
    [BAL, "Talco e baunilha suave."],
    [CLE, "Roupa limpa."],
    [STR, "Tênis novo saindo da caixa."],
  ]),
  q("decoracao", "O que você colocaria na parede?", [
    [LIG, "Uma pintura renascentista."],
    [VIN, "Fotos antigas em molduras."],
    [DRE, "Um céu estrelado que brilha no escuro."],
    [BLO, "Um cachecol do seu time."],
  ]),
  q("joia", "A joia perfeita:", [
    [COQ, "Um laço de cetim no cabelo."],
    [GOT, "Um crucifixo de prata."],
    [MER, "Uma pulseira de conchas."],
    [OFF, "Um relógio fino e brincos discretos."],
  ]),
  q("noite", "Uma noite perfeita:", [
    [DAR, "Ler um mistério à luz de velas."],
    [FAI, "Ver vaga-lumes no jardim."],
    [DFA, "Andar pela floresta sob a lua."],
    [Y2K, "Karaokê com as amigas."],
  ]),
  q("sonho", "Um sonho que você tem:", [
    [COT, "Ter uma casinha no campo."],
    [BAL, "Dançar num grande teatro."],
    [FGR, "Montar uma banda com as amigas."],
    [PRI, "Morar num castelo."],
  ]),
];

export const ESTETICA: TesteDef = {
  id: "estetica",
  titulo: "Qual sua estética",
  pergunta: "Qual é a sua estética?",
  descricao: "Dark Academia, Coquette, Y2K, Gothic, Cowgirl, Mob Wife e mais 24 estéticas: descubra qual das 30 combina com o seu jeito.",
  emoji: "🪞",
  cor: "#c98aa8",
  formato: "categorias",
  grupo: "estetica",
  usaGenero: true,
  categorias: ESTETICA_CATEGORIAS,
  aviso: "As estéticas são estilos da internet, sem dono; os textos foram escritos para o site.",
  montar: (rand) => montarCategorias(ESTETICA_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, ESTETICA_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
