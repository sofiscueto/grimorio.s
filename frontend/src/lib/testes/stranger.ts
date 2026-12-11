/**
 * Teste "Quem você seria em Stranger Things?". Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa ter visto a série): 25 perguntas × 5 opções.
 * São 25 personagens (a turma, os mais velhos, as famílias e o laboratório), e as combinações de cada pergunta
 * foram montadas para que cada um apareça exatamente 5 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const ONZ = "onze", MIK = "mike", DUS = "dustin", LUC = "lucas", WIL = "will", MAX = "max", STE = "steve", NAN = "nancy", ROB = "robin", EDD = "eddie";
const JON = "jonathan", JOY = "joyce", HOP = "hopper", MUR = "murray", ERI = "erica", BIL = "billy", KAR = "karen", BOB = "bob";
const ALE = "alexei", CHR = "chrissy", HOL = "holly", DER = "derek", BRE = "brenner", OWE = "owens", VEC = "vecna";

/** Medalhões em public/images/testes/stranger/<key>.webp. Ao salvar um novo, acrescente aqui. */
const IMAGENS = new Set<string>([
  "alexei", "billy", "bob", "brenner", "chrissy", "derek", "dustin", "eddie", "erica", "holly", "hopper", "jonathan", "joyce", "karen", "lucas", "max", "mike", "murray", "nancy", "onze", "owens", "robin", "steve", "vecna", "will",
]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/stranger/${key}.webp` : undefined);
/** Recortes dos personagens (sem fundo) em public/images/testes/stranger/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>([
  "alexei", "billy", "bob", "brenner", "chrissy", "derek", "dustin", "eddie", "erica", "holly", "hopper", "jonathan", "joyce", "karen", "lucas", "max", "mike", "murray", "nancy", "onze", "owens", "robin", "steve", "vecna", "will",
]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/stranger/personagens/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

const p = (key: string, name: string, sub: string, color: string, description: string): Categoria => ({
  key,
  name,
  sub,
  emoji: "",
  color,
  description,
  imagem: imagem(key),
  personagem: personagem(key),
});

export const STRANGER_CATEGORIAS: Categoria[] = [
  p(ONZ, "Onze", "Poucas palavras e uma força enorme", "#e0457b", "Você fala pouco, sente muito e tem uma força que nem você sabe o tamanho. Ainda está descobrindo o mundo do seu jeito, e quando alguém mexe com quem você ama, ninguém segura."),
  p(MIK, "Mike", "O coração que mantém o grupo junto", "#3d6fd1", "Você é o centro da turma: organiza, chama todo mundo e não deixa ninguém para trás. Intens{a} e apaixonad{a}, defende os amigos com unhas e dentes, mesmo quando é teimos{a}."),
  p(DUS, "Dustin", "Curiosidade, ciência e muito carisma", "#e08a1e", "Você é curiosidade pura: quer entender como tudo funciona e ainda faz todo mundo rir no caminho. Otimista e sem vergonha de ser quem é, faz amizade até com quem ninguém esperava."),
  p(LUC, "Lucas", "O pé no chão que protege a turma", "#3f9d5a", "Você é a voz da razão: desconfia do plano maluco, mas vai junto para proteger todo mundo. Prátic{a}, corajos{a} e leal, prefere a verdade dura a uma ilusão bonita."),
  p(WIL, "Will", "Sensível, artista e mais forte do que parece", "#7a5cc8", "Você é quiet{a}, sensível e chei{a} de imaginação. Sente as coisas antes de todo mundo e se expressa melhor desenhando do que falando, e já aguentou mais do que muita gente aguentaria."),
  p(MAX, "Max", "Independente, sarcástica e de coração guardado", "#d9482b", "Você é independente, dur{a} na queda e tem resposta afiada para tudo. Não gosta de mostrar quando está mal, mas quem conquista a sua confiança ganha alguém leal para a vida inteira."),
  p(STE, "Steve", "De popular a babá oficial da turma", "#c9a227", "Você tem um coração bem maior do que a primeira impressão mostra. Aprendeu com os próprios erros, cuida dos mais novos como se fossem seus e encara qualquer perigo com o cabelo impecável."),
  p(NAN, "Nancy", "A investigadora que não larga a verdade", "#b5254f", "Você é determinação: quando quer descobrir alguma coisa, não para até chegar na verdade. Organizad{a}, corajos{a} e muito competente, não aceita que ninguém te subestime."),
  p(ROB, "Robin", "Fala sem parar e decifra qualquer código", "#2a9db0", "Você pensa rápido, fala mais rápido ainda e tem um humor que conquista qualquer um. Inteligente e autêntic{a}, decifra o que ninguém entende e é a amizade mais divertida que alguém pode ter."),
  p(EDD, "Eddie", "O excluído com orgulho e coração de ouro", "#4a4a5a", "Você não liga para o que a escola acha de você e acolhe todo mundo que se sente diferente. Barulhent{a}, dramátic{a} e generos{a}, descobre na hora certa que é bem mais corajos{a} do que pensava."),
  p(JON, "Jonathan", "O fotógrafo quieto que protege a família", "#5a7a9a", "Você é na sua, observa o mundo pela lente e não faz questão de se enturmar. Por trás do jeito fechado existe alguém leal, sensível e capaz de tudo pela família."),
  p(JOY, "Joyce", "A mãe que nunca desiste", "#6b8a3a", "Você é aquela pessoa que todo mundo chama de exagerad{a} até perceber que tinha razão. Intuitiv{a}, incansável e [protetora|protetor|protetore], não desiste de quem ama nem quando o mundo inteiro manda parar."),
  p(HOP, "Hopper", "O xerife durão de coração mole", "#8a6a3a", "Você parece ranzinza, mal-humorad{a} e sem paciência, mas é só a casca. Por dentro existe alguém que protege quem ama com tudo o que tem, de preferência depois de um café."),
  p(MUR, "Murray", "O investigador que já sabia de tudo", "#7a5a2a", "Você desconfia da versão oficial de qualquer história e quase sempre está cert{a}. Diret{a} até demais, inteligente e chei{a} de manias, enxerga o que os outros preferem ignorar."),
  p(ERI, "Erica", "A caçula afiada que não trabalha de graça", "#c85a8a", "Você tem resposta para tudo e não aceita ser subestimad{a} por causa da idade. Espert{a}, prátic{a} e boa de negócio, ajuda sim, mas sempre deixa claro o que ganha com isso."),
  p(BIL, "Billy", "O rebelde com uma ferida antiga", "#8a2a2a", "Você chega chamando atenção e não tem medo de briga. Por trás da pose existe alguém que carrega muita coisa sozinh{a}, e que pode surpreender quando decide fazer o certo."),
  p(KAR, "Karen", "A mãe que sonha com mais", "#d9a23a", "Você cuida de todo mundo, mantém a casa de pé e raramente recebe um obrigado. Às vezes sonha com uma vida mais emocionante, mas quando alguém mexe com os seus, vira uma fera."),
  p(BOB, "Bob", "O super-herói de suéter", "#8a7a5a", "Você é gentileza e bom humor em pessoa. Nerd assumid{a}, adora um enigma, conserta qualquer coisa e, quando chega a hora, é bem mais corajos{a} do que todo mundo imaginava."),
  p(ALE, "Alexei", "O cientista que só queria uma raspadinha", "#d94a4a", "Você encontra alegria nas coisas simples: um doce, um parque de diversões, uma boa companhia. Inteligente e sem pose nenhuma, conquista as pessoas sem nem perceber."),
  p(CHR, "Chrissy", "A popular que esconde o que sente", "#3a8a5a", "Você é simpátic{a}, gentil com todo mundo e parece ter a vida perfeita. Por dentro guarda mais coisa do que mostra, e quem olha com atenção encontra alguém doce e sincer{a}."),
  p(HOL, "Holly", "A caçula que vive nas histórias", "#5a8ac8", "Você tem uma imaginação sem fim e enxerga magia onde ninguém vê. Parece pequen{a} perto de todo mundo, mas percebe tudo e é bem mais corajos{a} do que parece."),
  p(DER, "Derek", "O provocador que esconde um lado bom", "#4a6ac8", "Você adora provocar, fazer piada na hora errada e ver no que dá. Parece implicante, mas por trás da marra existe alguém que só quer um lugar na turma."),
  p(BRE, "Brenner", "O homem que controla o laboratório", "#5a5a6a", "Você é estratégia e controle. Enxerga o potencial das pessoas antes delas mesmas, gosta de ter cada detalhe nas mãos e não costuma aceitar um não como resposta."),
  p(OWE, "Owens", "O médico que escolheu o lado certo", "#6a8aa8", "Você é prátic{a}, inteligente e tem um humor seco que alivia qualquer tensão. Já fez parte de coisas com as quais não concorda, mas sabe a hora de fazer o certo."),
  p(VEC, "Vecna", "A mente que quer mudar o mundo", "#6a2a3a", "Você enxerga a falsidade das pessoas de longe e não tem paciência para regras que não fazem sentido. Solitári{a}, brilhante e intens{a}, sonha com um mundo organizado do seu jeito."),
];

export const STRANGER_PERGUNTAS: Pergunta[] = [
  q("grupo", "Num grupo de amigos, qual é o seu papel?", [
    ["onze", "Falo pouco, mas quando mexem com os meus, sou a primeira pessoa a reagir."],
    ["nancy", "Quem descobre a verdade quando todo mundo prefere não ver."],
    ["dustin", "Quem tem as ideias mais malucas e explica cada uma por vinte minutos."],
    ["lucas", "Quem pergunta se isso é mesmo uma boa ideia."],
    ["bob", "Quem resolve com calma o enigma que travou todo mundo."],
  ]),
  q("frase", "Qual destas frases você diria?", [
    ["eddie", "Os esquisitos são os mais interessantes."],
    ["steve", "Eu não sou [a mais esperta|o mais esperto|e mais esperte], mas eu fico."],
    ["mike", "Amigo não mente."],
    ["hopper", "Manhã é para café e reflexão."],
    ["erica", "Eu ajudo. Mas o que eu ganho com isso?"],
  ]),
  q("noite", "Sexta à noite em casa. O que você faz?", [
    ["mike", "Chamo os amigos para jogar algo que dure a madrugada toda."],
    ["robin", "Maratono filmes antigos e comento cada cena."],
    ["will", "Desenho, de fone, sem ver o tempo passar."],
    ["karen", "Banho de banheira, uma taça de vinho e um livro de romance."],
    ["jonathan", "Fico sozinh{a} ouvindo um disco e mexendo nas minhas fotos."],
  ]),
  q("apoio", "Um amigo está com medo de algo. Você…", [
    ["steve", "Digo que vou junto e que nada vai acontecer com ele."],
    ["joyce", "Acredito nele, mesmo que o resto do mundo ache loucura."],
    ["nancy", "Ajudo a descobrir o que está por trás desse medo."],
    ["alexei", "Levo ele para comer alguma coisa gostosa até o medo passar."],
    ["bob", "Conto de quando eu também tive medo e como eu superei."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    ["dustin", "Que meus amigos sigam em frente e me deixem para trás."],
    ["eddie", "Fugir quando deveria ter ficado."],
    ["will", "Que ninguém entenda o que se passa dentro de mim."],
    ["max", "Que eu mesm{a} me afunde e não consiga sair."],
    ["chrissy", "Que descubram que eu não sou tão perfeit{a} quanto pareço."],
  ]),
  q("critica", "Qual crítica você mais ouve?", [
    ["dustin", "Você não para de falar."],
    ["robin", "Você fala rápido demais quando fica nervos{a}."],
    ["murray", "Você vê conspiração em tudo."],
    ["hopper", "Você é ranzinza demais."],
    ["erica", "Você tem resposta para tudo, e nem sempre educada."],
  ]),
  q("amizade", "O que você oferece numa amizade?", [
    ["lucas", "Lealdade e bom senso, mesmo quando ninguém quer ouvir."],
    ["onze", "Tudo. Quem me acolhe tem a minha vida."],
    ["max", "Pouca gente entra. Quem entra, eu protejo."],
    ["steve", "Carona, conselho ruim e muito cuidado."],
    ["alexei", "Alegria simples e companhia para qualquer bobagem."],
  ]),
  q("festa", "Você está numa festa. Onde te encontram?", [
    ["robin", "Fazendo um comentário irônico sobre a festa."],
    ["max", "Perto da porta, pront{a} para ir embora quando quiser."],
    ["billy", "No centro de tudo, chamando atenção sem fazer esforço."],
    ["chrissy", "Animando a festa e puxando conversa com quem está sozinho no canto."],
    ["jonathan", "Eu nem fui. Fiquei em casa, e tudo bem."],
  ]),
  q("escola", "Na escola, como você era (ou é)?", [
    ["will", "Na minha, no fundo da sala, desenhando no caderno."],
    ["mike", "No clube mais nerd da escola, e com orgulho."],
    ["steve", "Popular no começo. Depois, alguém melhor."],
    ["nancy", "[Primeira|Primeiro|Primeire] da turma e escrevendo para o jornal."],
    ["derek", "Quem faz piada na hora errada e vive na diretoria."],
  ]),
  q("ferias", "Férias de verão. O que você faz?", [
    ["onze", "Tento viver coisas normais pela primeira vez."],
    ["steve", "Arrumo um emprego qualquer e cuido da molecada."],
    ["karen", "Fico na beira da piscina sonhando com uma vida mais emocionante."],
    ["billy", "Trabalho de salva-vidas, de óculos escuros, sem pressa nenhuma."],
    ["holly", "Invento um mundo de faz de conta no quintal."],
  ]),
  q("perigo", "Algo estranho acontece na sua cidade. Você…", [
    ["dustin", "Monto um plano e acordo todo mundo pelo rádio."],
    ["nancy", "Investigo até descobrir quem está escondendo o quê."],
    ["murray", "Já sabia. Avisei todo mundo e ninguém acreditou."],
    ["joyce", "Viro a casa de cabeça para baixo até encontrar uma resposta."],
    ["hopper", "Pego a lanterna e vou na frente."],
  ]),
  q("talento", "Qual é o seu talento?", [
    ["will", "Perceber quando algo não está certo antes de todo mundo."],
    ["onze", "Fazer o impossível quando alguém que amo está em perigo."],
    ["eddie", "Contar uma história que prende todo mundo."],
    ["brenner", "Enxergar o potencial que a pessoa ainda nem sabe que tem."],
    ["vecna", "Descobrir o ponto fraco de qualquer pessoa."],
  ]),
  q("defeito", "Qual é o seu defeito?", [
    ["lucas", "Quero ser aceit{a} por todo mundo."],
    ["robin", "Penso demais em voz alta."],
    ["eddie", "Faço drama até das coisas pequenas."],
    ["billy", "Desconto nos outros o que dói em mim."],
    ["derek", "Provoco os outros só para ver no que dá."],
  ]),
  q("musica", "Qual música toca enquanto você anda pela rua?", [
    ["robin", "Algo que ninguém conhece e eu adoro explicar."],
    ["will", "Algo triste e bonito."],
    ["eddie", "Algo pesado e barulhento."],
    ["lucas", "Algo que todo mundo canta junto."],
    ["jonathan", "Um punk antigo que eu gravei numa fita para alguém."],
  ]),
  q("presente", "Que presente você mais gostaria de ganhar?", [
    ["nancy", "Uma pista para uma história que ninguém contou."],
    ["holly", "Um livro de contos de fadas cheio de ilustrações."],
    ["erica", "Dinheiro. Simples e prático."],
    ["onze", "Uma tarde inteira comendo besteira com quem eu amo."],
    ["alexei", "Um ursinho de pelúcia ganho num parque de diversões."],
  ]),
  q("trabalho", "Qual seria o seu trabalho?", [
    ["owens", "Médic{a}, de jaleco e com um café na mão."],
    ["brenner", "Chefe de um laboratório secreto, com tudo sob o meu controle."],
    ["murray", "[Investigadora|Investigador|Investigadore] por conta própria, com uma parede cheia de recortes."],
    ["bob", "Consertando aparelhos numa loja de eletrônicos."],
    ["joyce", "Qualquer um, contanto que pague as contas e eu chegue cedo em casa."],
  ]),
  q("comida", "Qual é a sua comida preferida?", [
    ["alexei", "Raspadinha de cereja. Nada se compara."],
    ["hopper", "Café preto e rosquinha."],
    ["derek", "Salgadinho de pacote, na frente do videogame."],
    ["karen", "Um jantar caprichado, com a família toda na mesa."],
    ["vecna", "Nenhuma. Comida é só uma distração."],
  ]),
  q("objeto", "Que objeto você sempre leva com você?", [
    ["jonathan", "Uma câmera."],
    ["max", "Um walkman com a minha fita preferida."],
    ["mike", "Um walkie-talkie, para nunca perder contato."],
    ["holly", "Um bichinho de pelúcia que eu tenho desde pequen{a}."],
    ["owens", "Uma maleta com tudo o que alguém pode precisar numa emergência."],
  ]),
  q("raiva", "Quando fica com raiva, você…", [
    ["billy", "Explodo. Quem estiver perto que se cuide."],
    ["max", "Coloco o fone e saio sem falar nada."],
    ["erica", "Solto uma frase tão afiada que a pessoa fica sem reação."],
    ["brenner", "Não levanto a voz. Só deixo claro quem manda."],
    ["chrissy", "Engulo e sorrio, mesmo morrendo por dentro."],
  ]),
  q("familia", "Qual é o seu papel na família?", [
    ["joyce", "Quem atravessaria qualquer coisa por quem ama."],
    ["karen", "Quem mantém a casa funcionando sem ninguém agradecer."],
    ["holly", "A pessoa mais nova, que todo mundo esquece, mas que percebe tudo."],
    ["mike", "Quem some no porão com os amigos e só aparece para jantar."],
    ["lucas", "Quem vive implicando com os irmãos, mas defende quando precisa."],
  ]),
  q("segredo", "Qual é o seu segredo?", [
    ["chrissy", "Por trás do sorriso, estou mais cansad{a} do que todo mundo imagina."],
    ["vecna", "Acho a maioria das pessoas falsa e previsível."],
    ["derek", "No fundo, eu queria ser amig{a} de quem eu provoco."],
    ["bob", "Eu era [a|o|e] nerd da escola, e tenho orgulho disso até hoje."],
    ["murray", "Falo mais línguas do que você imagina."],
  ]),
  q("regras", "Qual é a sua relação com regras?", [
    ["brenner", "Regras existem para quem obedece. Quem cria as regras sou eu."],
    ["owens", "Sigo, mas sei a hora certa de quebrar por uma boa causa."],
    ["hopper", "Eu sou a lei por aqui, mas faço do meu jeito."],
    ["erica", "Regra boa é a que vem com contrato e pagamento."],
    ["vecna", "O mundo é preso a regras inúteis. Eu quero outra ordem."],
  ]),
  q("shopping", "No shopping, onde te encontram?", [
    ["dustin", "Na sorveteria, conversando com quem trabalha lá."],
    ["alexei", "No parque de diversões do estacionamento, tentando ganhar um prêmio."],
    ["chrissy", "Experimentando roupas com as amigas."],
    ["jonathan", "Na loja de revelação de fotos."],
    ["billy", "Encostad{a} no carro, no estacionamento, esperando alguém."],
  ]),
  q("poder", "Se pudesse ter um poder, qual seria?", [
    ["holly", "Entrar dentro das histórias que eu leio."],
    ["vecna", "Entrar na mente das pessoas."],
    ["owens", "Curar qualquer pessoa."],
    ["karen", "Voltar no tempo e fazer escolhas diferentes."],
    ["brenner", "Saber tudo o que as pessoas escondem."],
  ]),
  q("conselho", "Que conselho você daria?", [
    ["joyce", "Nunca desista de quem você ama, mesmo quando ninguém acredita."],
    ["bob", "Encare o medo de frente, que ele encolhe."],
    ["murray", "Desconfie sempre da versão oficial."],
    ["derek", "Quem parece o pior da turma às vezes só precisa de um amigo."],
    ["owens", "Faça o certo, mesmo que seja tarde."],
  ]),
];

export const STRANGER: TesteDef = {
  id: "stranger",
  titulo: "Stranger Things",
  pergunta: "Quem você seria em Stranger Things?",
  descricao: "A turma de Hawkins, os mais velhos, as famílias e até o laboratório: descubra com quem você mais se parece entre 25 personagens.",
  emoji: "",
  cor: "#d62f2f",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: STRANGER_CATEGORIAS,
  aviso: "Não tem relação com a Netflix nem com os criadores da série. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarCategorias(STRANGER_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, STRANGER_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
