/**
 * Teste "Quem você seria nos mundos estranhos?" (Coraline, O Estranho Mundo de Jack, A Noiva Cadáver, Wildwood,
 * ParaNorman, Frankenweenie, A Casa Monstro, Kubo, Os Boxtrolls e Link Perdido). Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa ter visto os filmes): 23 perguntas × 4 opções.
 * São 23 personagens; a pergunta i usa os personagens i, i+6, i+12 e i+18 (contando em roda), então cada um aparece
 * exatamente 4 vezes e nunca dois do mesmo filme na mesma pergunta.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { montarCategorias, type Pergunta, type TesteDef } from "./comum";
import { calcularSimples, fabricaResultado, perguntaSimples as q } from "./simples";

const COR = "coraline", WYB = "wybie", OUT = "outramae";
const JAC = "jack", SAL = "sally", OOG = "oogie";
const VIC = "victor", EMI = "emily", VIT = "victoria";
const PRU = "prue", CUR = "curtis";
const NOR = "norman", NEI = "neil", AGG = "aggie";
const VFR = "victorf", SPA = "sparky", ELS = "elsa";
const DJ = "dj", CHO = "chowder", JEN = "jenny";
const KUB = "kubo", EGG = "eggs", LIN = "link";

/** Medalhões em public/images/testes/stopmotion/<key>.webp e recortes em .../personagens/<key>.webp. */
const TODOS = ["coraline", "wybie", "outramae", "jack", "sally", "oogie", "victor", "emily", "victoria", "prue", "curtis", "norman", "neil", "aggie", "victorf", "sparky", "elsa", "dj", "chowder", "jenny", "kubo", "eggs", "link"];
const IMAGENS = new Set<string>(TODOS);
const PERSONAGENS = new Set<string>(TODOS);
const p = fabricaResultado("stopmotion", IMAGENS, PERSONAGENS);

export const STOPMOTION_CATEGORIAS = [
  p(COR, "Coraline", "Coraline e o Mundo Secreto", "#3a6ac0", "Você é a Coraline: curios{a}, corajos{a} e sem paciência para o tédio. Abre todas as portas (até as que deveria deixar fechadas) e, quando a coisa aperta, enfrenta qualquer monstro para salvar quem ama."),
  p(WYB, "Wybie", "Coraline e o Mundo Secreto", "#7a6a5a", "Você é o Wybie: tagarela quando está sem graça, meio desajeitad{a} e cheio de engenhocas, mas leal até o fim. Aparece do nada, fala demais e é exatamente quem salva o dia."),
  p(OUT, "Outra Mãe", "Coraline e o Mundo Secreto", "#2a2a3a", "Você é a Outra Mãe (no lado bom): caprichos{a}, detalhista e capaz de transformar qualquer casa num sonho. Só cuidado com a vontade de controlar tudo: quem ama deixa ir."),
  p(JAC, "Jack Skellington", "O Estranho Mundo de Jack", "#e8e0d0", "Você é o Jack: carismático, criativo e sempre achando que deve existir algo além da rotina. Se joga nas ideias com um entusiasmo enorme, às vezes exagerado, mas é isso que te faz brilhar."),
  p(SAL, "Sally", "O Estranho Mundo de Jack", "#a05a8a", "Você é a Sally: intuitiv{a}, delicad{a} e muito mais forte do que parece. Percebe quando algo vai dar errado antes de todo mundo, costura soluções com as próprias mãos e luta pela própria liberdade."),
  p(OOG, "Oogie Boogie", "O Estranho Mundo de Jack", "#6a8a3a", "Você é o Oogie Boogie (versão festa): adora música alta, jogos de sorte e uma boa bagunça. Tem uma energia que enche o ambiente, só precisa lembrar que nem tudo é aposta."),
  p(VIC, "Victor Van Dort", "A Noiva Cadáver", "#5a6a8a", "Você é o Victor Van Dort: tímid{a}, gentil e um pouco desastrad{a}. Fica nervos{a} com facilidade, mas tem um coração enorme, toca piano como ninguém e sempre faz a coisa certa no fim."),
  p(EMI, "Emily", "A Noiva Cadáver", "#7ab0d0", "Você é a Emily: romântica, sonhadora e cheia de sentimento. Ama com tudo, canta a própria dor e, quando chega a hora, aprende a deixar ir com uma generosidade que emociona."),
  p(VIT, "Victoria Everglot", "A Noiva Cadáver", "#8a8a9a", "Você é a Victoria: educad{a}, gentil e cheia de regras para cumprir, mas com uma vontade enorme de escolher o próprio caminho. Por baixo da calma, existe muita coragem."),
  p(PRU, "Prue McKeel", "Wildwood", "#3a7a4a", "Você é a Prue: determinad{a}, corajos{a} e [protetora|protetor|protetore] de quem ama. Atravessaria uma floresta inteira, encantada ou não, para trazer alguém de volta para casa."),
  p(CUR, "Curtis Mehlberg", "Wildwood", "#c0802b", "Você é o Curtis: fã de aventura, sonhador e leal. Passou a vida imaginando ser herói e, quando a chance chega, descobre que a coragem já estava ali o tempo todo."),
  p(NOR, "Norman Babcock", "ParaNorman", "#6a8ab0", "Você é o Norman: sensível, diferente e de bom coração. Enxerga coisas que os outros não veem, é muitas vezes [incompreendida|incompreendido|incompreendide], mas é exatamente esse jeito que salva todo mundo."),
  p(NEI, "Neil Downe", "ParaNorman", "#e0a050", "Você é o Neil: otimista, amigável e incapaz de guardar rancor. Faz amizade com todo mundo, principalmente com quem está sozinho, e deixa qualquer dia mais leve."),
  p(AGG, "Aggie Prenderghast", "ParaNorman", "#4a7a7a", "Você é a Aggie: alguém que sente muito e já foi [julgada|julgado|julgade] por ser diferente. Por trás da tempestade, existe uma pessoa que só queria ser entendida, e merece."),
  p(VFR, "Victor Frankenstein", "Frankenweenie", "#5a5a6a", "Você é o Victor Frankenstein: inventiv{a}, introvertid{a} e apaixonad{a} por ciência. Passa horas criando no sótão e faria qualquer coisa, até o impossível, por quem ama."),
  p(SPA, "Sparky", "Frankenweenie", "#d0d0c0", "Você é o Sparky: leal, brincalhão e feliz com as coisas simples. Corre para a porta quando quem ama chega e não precisa de mais nada além de uma bolinha e companhia."),
  p(ELS, "Elsa Van Helsing", "Frankenweenie", "#9a7ab0", "Você é a Elsa: doce, gentil e um pouco tímid{a}. Tem uma voz bonita, um coração sensível e um jeito calmo que acalma quem está perto."),
  p(DJ, "DJ Walters", "A Casa Monstro", "#4a6a9a", "Você é o DJ: [observadora|observador|observadore], cautelos{a} e responsável. Repara em tudo, desconfia do que parece estranho e é quem monta o plano quando ninguém mais acredita."),
  p(CHO, "Chowder", "A Casa Monstro", "#c0602b", "Você é o Chowder: engraçad{a}, atrapalhad{a} e meio fanfarrão. Diz que não tem medo de nada (tem) e transforma até um susto numa piada."),
  p(JEN, "Jenny Bennett", "A Casa Monstro", "#c03a5a", "Você é a Jenny: inteligente, prática e líder nata. Não perde tempo com bobagem, organiza o grupo e resolve o problema enquanto os outros ainda estão discutindo."),
  p(KUB, "Kubo", "Kubo e as Cordas Mágicas", "#d0482b", "Você é o Kubo: contador de histórias, criativ{a} e corajos{a}. Transforma papel em magia, música em aventura e carrega a família no coração aonde for."),
  p(EGG, "Eggs", "Os Boxtrolls", "#8a6a3a", "Você é o Eggs: puro de coração e criado longe do padrão. Defende quem os outros rejeitam e mostra que família é quem cuida de você, não quem se parece com você."),
  p(LIN, "Mr. Link", "Link Perdido", "#7a8a4a", "Você é o Mr. Link: gentil, educad{a} e levando tudo ao pé da letra. Está em busca do seu lugar no mundo e descobre que pertencer é ter amigos de verdade."),
];

export const STOPMOTION_PERGUNTAS: Pergunta[] = [
  q("casa-nova", "Primeiro dia numa casa nova. O que você faz?", [
    [COR, "Exploro cada canto, inclusive a portinha trancada."],
    [VIC, "Fico no quarto, nervos{a}, ensaiando como me apresentar."],
    [NEI, "Bato na porta dos vizinhos para fazer amizade."],
    [CHO, "Procuro a cozinha e digo que não tenho medo de nada (tenho)."],
  ]),
  q("atencao", "Como você chama a atenção de quem você gosta?", [
    [WYB, "Apareço do nada, falo demais e saio correndo."],
    [EMI, "Faço uma promessa e canto uma música."],
    [AGG, "Fico de longe, achando que ninguém me entende."],
    [JEN, "Vou direto ao ponto, sem enrolação."],
  ]),
  q("dia-livre", "O que você faz num dia livre?", [
    [OUT, "Preparo um banquete perfeito para impressionar alguém."],
    [VIT, "Leio escondid{a}, longe das regras de casa."],
    [VFR, "Um experimento no sótão."],
    [KUB, "Conto histórias na praça."],
  ]),
  q("frase", "Qual seria a sua fala mais famosa num filme?", [
    [JAC, "\"Tem que existir algo mais do que isso!\""],
    [PRU, "\"Ninguém mexe com quem eu amo.\""],
    [SPA, "\"Bora brincar?\""],
    [EGG, "\"Ser diferente não é ser monstro.\""],
  ]),
  q("grupo", "No grupo de amigos, você é…", [
    [SAL, "Quem percebe que vai dar errado antes de todo mundo."],
    [CUR, "Quem quer ser o herói da história."],
    [ELS, "Quem é doce com todo mundo."],
    [LIN, "Quem leva tudo ao pé da letra."],
  ]),
  q("halloween", "Uma noite de Halloween perfeita:", [
    [OOG, "Festa com música alta e jogos de sorte."],
    [NOR, "Maratona de filmes de terror."],
    [DJ, "Vigiar pela janela a casa mais estranha da rua."],
    [COR, "Explorar a casa mais assustadora do bairro."],
  ]),
  q("defeito", "Qual destas trapalhadas é a sua cara?", [
    [VIC, "Fico nervos{a} e derrubo tudo."],
    [NEI, "Confio em todo mundo."],
    [CHO, "Digo que sou corajos{a} e saio correndo."],
    [WYB, "Falo sem parar quando fico sem graça."],
  ]),
  q("deixado", "Quando você é deixad{a} de lado…", [
    [EMI, "Fico triste, mas um dia aprendo a deixar ir."],
    [AGG, "Sinto uma raiva que vira tempestade."],
    [JEN, "Fico chatead{a}, mas sigo com o meu plano."],
    [OUT, "Faço de tudo para a pessoa voltar e não ir mais embora."],
  ]),
  q("tedio", "O que você faz quando está entediad{a}?", [
    [VIT, "Sonho com uma vida diferente da que planejaram para mim."],
    [VFR, "Invento alguma coisa."],
    [KUB, "Dobro papel até virar um bicho."],
    [JAC, "Procuro um mundo novo para descobrir."],
  ]),
  q("amor", "Como você demonstra amor?", [
    [PRU, "Atravessando uma floresta inteira por alguém."],
    [SPA, "Correndo para a porta quando a pessoa chega."],
    [EGG, "Defendendo quem os outros rejeitam."],
    [SAL, "Costurando algo com as próprias mãos."],
  ]),
  q("hobby", "Qual hobby é o seu?", [
    [CUR, "Ler quadrinhos e imaginar aventuras."],
    [ELS, "Cantar."],
    [LIN, "Estudar boas maneiras."],
    [OOG, "Jogos de sorte, de dados a roleta."],
  ]),
  q("estranho", "Algo estranho acontece na sua rua. Você…", [
    [NOR, "Converso com quem ninguém mais vê."],
    [DJ, "Anoto tudo e monto uma teoria."],
    [COR, "Vou investigar [sozinha|sozinho|sozinhe]."],
    [VIC, "Fico apavorad{a}, mas ajudo."],
  ]),
  q("festa", "Festa à fantasia! Você…", [
    [NEI, "Converso com todo mundo, principalmente com quem está sozinho."],
    [CHO, "Ataco os salgadinhos."],
    [WYB, "Apareço com uma fantasia esquisita."],
    [EMI, "Danço como se fosse a última vez."],
  ]),
  q("irrita", "O que faz o seu sangue ferver?", [
    [AGG, "Ser julgad{a} por ser diferente."],
    [JEN, "Gente que não pensa antes de agir."],
    [OUT, "Quando alguém não faz o que eu quero."],
    [VIT, "Regras sem sentido."],
  ]),
  q("talento", "Que habilidade te salvaria numa aventura?", [
    [VFR, "Ciência e invenções."],
    [KUB, "Contar histórias."],
    [JAC, "Animar uma multidão."],
    [PRU, "Não desistir nunca."],
  ]),
  q("feliz", "O que você precisa para ser feliz?", [
    [SPA, "Alguém para brincar."],
    [EGG, "Uma família, mesmo que diferente."],
    [SAL, "Liberdade para sair de casa quando quiser."],
    [CUR, "Uma aventura de verdade."],
  ]),
  q("descrevem", "Como te descrevem?", [
    [ELS, "Doce e gentil."],
    [LIN, "Educad{a} e literal."],
    [OOG, "Festeir{a} e encrenqueir{a}."],
    [NOR, "Esquisit{a}, mas de bom coração."],
  ]),
  q("novato", "Alguém novo chega na escola.", [
    [DJ, "Observo de longe primeiro."],
    [COR, "Pergunto tudo sobre a pessoa."],
    [VIC, "Fico sem jeito de falar."],
    [NEI, "Convido para lanchar comigo."],
  ]),
  q("sombrio", "O seu lado sombrio:", [
    [CHO, "Me gabo do que nunca fiz."],
    [WYB, "Bisbilhoto demais."],
    [EMI, "Me apego demais."],
    [AGG, "Guardo mágoa por muito tempo."],
  ]),
  q("trabalho", "Num trabalho em grupo…", [
    [JEN, "Assumo a liderança e organizo tudo."],
    [OUT, "Faço tudo parecer perfeito por fora."],
    [VIT, "Faço a minha parte em silêncio, impecável."],
    [VFR, "Transformo o projeto numa invenção maluca."],
  ]),
  q("presente", "Qual presente te deixa feliz?", [
    [KUB, "Um instrumento musical."],
    [JAC, "Algo de um lugar onde eu nunca fui."],
    [PRU, "Um mapa."],
    [SPA, "Uma bolinha."],
  ]),
  q("medo", "Como você enfrenta o medo?", [
    [EGG, "Lembrando de quem precisa de mim."],
    [SAL, "Com um plano B costurado na manga."],
    [CUR, "Fingindo ser herói até virar um."],
    [ELS, "Cantando baixinho."],
  ]),
  q("lugar", "O seu lugar no mundo:", [
    [LIN, "Ainda estou procurando onde pertenço."],
    [OOG, "Onde tiver festa e aposta."],
    [NOR, "Um cemitério tranquilo."],
    [DJ, "O meu quarto, com um telescópio na janela."],
  ]),
];

export const STOPMOTION: TesteDef = {
  id: "stopmotion",
  titulo: "Mundos estranhos",
  pergunta: "Quem você seria nos mundos estranhos?",
  descricao: "Coraline, Jack, a Noiva Cadáver, Norman, Kubo e mais 18: descubra quem você seria nos filmes mais esquisitos (e lindos) que existem.",
  emoji: "",
  cor: "#4a5a8a",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: STOPMOTION_CATEGORIAS,
  aviso: "Não tem relação com a Laika, a Disney, a Warner Bros., a Sony nem com os autores dos livros. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarCategorias(STOPMOTION_PERGUNTAS, rand),
  calcular: calcularSimples(STOPMOTION_CATEGORIAS.map((c) => c.key)),
};
