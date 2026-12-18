/**
 * Teste "Quem você seria no mundo da Barbie?" (universo do filme Barbie). Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa ter visto o filme): 22 perguntas × 4 opções.
 * São 11 personagens, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const EST = "estereotipada", PRE = "presidente", ESQ = "estranha", KEN = "ken", ALL = "allan", GLO = "gloria";
const SAS = "sasha", RUT = "ruth", ADV = "advogada", RIV = "rival", PAT = "patinadora";

/** Ilustrações já salvas em public/images/testes/barbie/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([EST, PRE, ESQ, KEN, ALL, GLO, SAS, RUT, ADV, RIV, PAT]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/barbie/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const BARBIE_CATEGORIAS: Categoria[] = [
  {
    key: EST,
    imagem: imagem(EST),
    name: "Barbie Estereotipada",
    sub: "O dia perfeito (até deixar de ser)",
    emoji: "",
    color: "#e0218a",
    description: "Você é doçura, otimismo e um sorriso que contagia. Ama uma rotina bonita e um dia perfeito, e está descobrindo que sentir coisas difíceis também faz parte de ser gente de verdade.",
  },
  {
    key: PRE,
    imagem: imagem(PRE),
    name: "Barbie Presidente",
    sub: "A líder que nasceu para comandar",
    emoji: "",
    color: "#c9a227",
    description: "Você é liderança, confiança e visão. Organizad{a} e determinad{a}, toma decisões sem medo, inspira todo mundo à sua volta e acredita que todas as pessoas podem ser o que quiserem.",
  },
  {
    key: ESQ,
    imagem: imagem(ESQ),
    name: "Barbie Estranha",
    sub: "A sabedoria de quem é diferente",
    emoji: "",
    color: "#7a5cc8",
    description: "Você é diferente, e tem orgulho disso. Sincer{a}, criativ{a} e chei{a} de sabedoria, já foi deixad{a} de lado, mas é exatamente para você que todo mundo corre quando precisa de uma resposta de verdade.",
  },
  {
    key: KEN,
    imagem: imagem(KEN),
    name: "Ken",
    sub: "Descobrindo que é suficiente",
    emoji: "",
    color: "#3fa9f5",
    description: "Você é dedicação, bom humor e um coração enorme. Às vezes quer muito ser notad{a}, mas está aprendendo que tem valor por si só, com ou sem plateia.",
  },
  {
    key: ALL,
    imagem: imagem(ALL),
    name: "Allan",
    sub: "O quieto que resolve tudo",
    emoji: "",
    color: "#e0a526",
    description: "Você é discret{a}, prestativ{a} e muito mais capaz do que imaginam. Fala pouco, ajuda muito e, quando a situação aperta, é quem encontra a saída sem fazer alarde.",
  },
  {
    key: GLO,
    imagem: imagem(GLO),
    name: "Gloria",
    sub: "A voz que diz a verdade",
    emoji: "",
    color: "#d9581f",
    description: "Você é criatividade, sensibilidade e coragem de falar o que sente. Cansad{a} de expectativas impossíveis, diz verdades que todo mundo precisava ouvir e transforma o cansaço em inspiração.",
  },
  {
    key: SAS,
    imagem: imagem(SAS),
    name: "Sasha",
    sub: "A sinceridade sem filtro",
    emoji: "",
    color: "#5b4a78",
    description: "Você é sinceridade, senso crítico e um coração mais mole do que deixa parecer. Não finge que está tudo bem só para agradar, enxerga o que está errado antes de todo mundo e, quando se importa, se importa de verdade.",
  },
  {
    key: RUT,
    imagem: imagem(RUT),
    name: "Ruth",
    sub: "A criadora que vê longe",
    emoji: "",
    color: "#b07a8c",
    description: "Você é ternura, sabedoria e visão. Cria coisas que duram, olha para as pessoas com carinho e lembra a todo mundo que ninguém precisa ter todas as respostas para começar.",
  },
  {
    key: ADV,
    imagem: imagem(ADV),
    name: "Barbie Advogada",
    sub: "Argumento pronto para tudo",
    emoji: "",
    color: "#8c2f4f",
    description: "Você é preparo, senso de justiça e argumento afiado. Estuda o caso, defende quem precisa e não deixa uma injustiça passar sem uma boa resposta.",
  },
  {
    key: RIV,
    imagem: imagem(RIV),
    name: "Outro Ken",
    sub: "O rival que adora uma disputa",
    emoji: "",
    color: "#2fa3a0",
    description: "Você é competitiv{a}, confiante e adora um desafio. Gosta de praia, de esporte e de provar quem manda na areia, mas por trás de toda disputa existe alguém que só quer ter o seu lugar no grupo.",
  },
  {
    key: PAT,
    imagem: imagem(PAT),
    name: "Barbie Patinadora",
    sub: "Liberdade sobre rodinhas",
    emoji: "",
    color: "#ff69b4",
    description: "Você é energia, aventura e coragem de sair da rotina. Ama movimento, ar livre e novidade, e não tem medo de cair, porque sabe que levantar faz parte da diversão.",
  },
];

export const BARBIE_PERGUNTAS: Pergunta[] = [
  q("manha", "Como começa o seu dia?", [
    [EST, "Do mesmo jeito todo dia, e eu adoro essa rotina."],
    [KEN, "Conferindo se alguém respondeu a minha mensagem."],
    [PRE, "Com a agenda aberta e três reuniões marcadas."],
    [SAS, "Ignorando o despertador, com o fone já no ouvido."],
  ]),
  q("elogio", "Qual elogio você mais gosta de ouvir?", [
    [EST, "Você deixa o dia de todo mundo melhor."],
    [GLO, "Você fala o que todo mundo pensa e ninguém tem coragem de dizer."],
    [ADV, "É impossível ganhar uma discussão de você."],
    [ALL, "Você é a pessoa mais confiável do grupo."],
  ]),
  q("grupo", "Toda turma tem os seus papéis. Você é quem…", [
    [PRE, "Toma as decisões e assume a responsabilidade."],
    [GLO, "Faz o discurso que muda a cabeça de todo mundo."],
    [ESQ, "Dá o conselho estranho que funciona."],
    [ALL, "Fica quiet{a}, mas resolve tudo nos bastidores."],
  ]),
  q("sonho", "Qual é o seu sonho?", [
    [EST, "Que todo dia seja o melhor dia de todos."],
    [KEN, "Ser notad{a} e valorizad{a} por quem eu gosto."],
    [RUT, "Criar algo que continue existindo depois de mim."],
    [ESQ, "Ser aceit{a} exatamente do jeito que sou."],
  ]),
  q("crise", "De repente você começa a se perguntar qual o sentido de tudo. O que faz?", [
    [EST, "Me assusto, choro um pouco e saio para descobrir."],
    [GLO, "Converso com alguém que já passou por isso. Tipo eu mesm{a}."],
    [KEN, "Procuro uma coisa nova para ser a minha identidade."],
    [RUT, "Faço um chá e lembro que as perguntas também fazem parte."],
  ]),
  q("frase", "Qual destas frases é sua?", [
    [ESQ, "Ser diferente é o meu superpoder."],
    [RIV, "Eu sou melhor nisso, e posso provar."],
    [KEN, "Eu só queria que alguém me notasse."],
    [ALL, "Ninguém repara em mim, e às vezes isso é bom."],
  ]),
  q("roupa", "Como você se veste?", [
    [EST, "Combinando cada detalhe."],
    [ALL, "Igual todo dia. Funciona."],
    [RIV, "Roupa de praia, sempre pront{a} para o surfe."],
    [SAS, "De preto, com o fone pendurado no pescoço."],
  ]),
  q("lugar", "Onde você se sente em casa?", [
    [PAT, "Na pista de patinação, com música alta."],
    [GLO, "Na minha cozinha, de madrugada, com um caderno."],
    [ESQ, "Num lugar onde ninguém me julga."],
    [RUT, "Numa sala tranquila, com uma xícara de chá e tempo para conversar."],
  ]),
  q("defeito", "Se pudesse mudar uma coisa em você, o que seria?", [
    [PRE, "Acho que sempre tenho razão."],
    [GLO, "Me cobro demais e não descanso nunca."],
    [SAS, "Sou sincer{a} demais, às vezes sem dó."],
    [KEN, "Faço de tudo para ser aceit{a}, até o que não quero."],
  ]),
  q("medo", "Qual é o seu medo?", [
    [EST, "Deixar de ser feliz."],
    [ADV, "Perder uma causa por falta de preparo."],
    [PAT, "Ficar pres{a} numa rotina sem nenhuma novidade."],
    [ESQ, "Ser esquecid{a} num canto."],
  ]),
  q("festa", "A música aumentou e a pista encheu. Você é quem…", [
    [EST, "Organizou tudo e está dançando no meio."],
    [RUT, "Observa tudo com carinho e vai conversar com quem ficou de fora."],
    [RIV, "Desafia alguém para uma disputa de dança."],
    [ALL, "Fica no canto, só olhando, e ninguém nota."],
  ]),
  q("conselho", "Qual conselho você daria?", [
    [PRE, "Acredite em você e assuma o comando."],
    [RIV, "Nunca deixe ninguém passar na sua frente."],
    [RUT, "Não tenha pressa de saber quem você é. Você vai descobrindo."],
    [ALL, "Às vezes é melhor só observar."],
  ]),
  q("debate", "Num debate, você…", [
    [ADV, "Chega com exemplos e uma resposta para cada objeção."],
    [SAS, "Fala a verdade na cara, mesmo que doa."],
    [PRE, "Escuta todo mundo e dá a palavra final."],
    [ESQ, "Solta um comentário que ninguém esperava e muda o rumo da conversa."],
  ]),
  q("legado", "O que você quer deixar para o mundo?", [
    [RUT, "Uma ideia que ajude as pessoas a se enxergarem."],
    [ADV, "Regras mais justas para todo mundo."],
    [GLO, "Coragem para as pessoas dizerem o que sentem."],
    [KEN, "Uma lembrança de que eu fiz diferença."],
  ]),
  q("celular", "O que mais tem no seu celular?", [
    [SAS, "Playlist triste, memes e conversas que ninguém pode ver."],
    [PRE, "Agenda cheia e grupos de trabalho que não param."],
    [ADV, "Anotações, prazos e print de tudo, como prova."],
    [PAT, "Vídeos de manobras e fotos ao ar livre."],
  ]),
  q("viagem", "Você vai viajar para o mundo real. O que leva?", [
    [RUT, "Só o essencial e muita curiosidade."],
    [SAS, "Fone de ouvido e zero paciência."],
    [PAT, "Os patins, claro. Dá para conhecer o mundo sobre rodinhas."],
    [ALL, "Uma mala pronta desde ontem."],
  ]),
  q("injustica", "Você vê uma injustiça. O que faz?", [
    [ADV, "Explico exatamente por que aquilo é errado, com argumentos."],
    [PRE, "Uso a minha posição para mudar as regras."],
    [GLO, "Faço um discurso que ninguém vai esquecer."],
    [SAS, "Reviro os olhos e falo o que todo mundo está pensando."],
  ]),
  q("ajuda", "Alguém vem pedir a sua ajuda. Você…", [
    [RUT, "Escuto com calma e ajudo a pessoa a enxergar o que ela já sabe."],
    [ADV, "Analiso o caso e monto um plano."],
    [ESQ, "Faço uma pergunta estranha que muda tudo."],
    [KEN, "Topo na hora, mesmo sem saber como ajudar."],
  ]),
  q("esporte", "Qual esporte é a sua cara?", [
    [RIV, "Surfe, de preferência com plateia."],
    [PAT, "Patins, com música no último volume."],
    [EST, "Qualquer um, desde que a roupa combine."],
    [KEN, "O que a pessoa que eu gosto estiver praticando."],
  ]),
  q("fim-de-semana", "O que você faz no fim de semana?", [
    [RIV, "Desafio alguém para uma competição na praia."],
    [PAT, "Saio para patinar pela orla, sem destino."],
    [ALL, "Fico em casa, quiet{a}, e adoro."],
    [SAS, "Durmo até tarde e não respondo ninguém."],
  ]),
  q("competicao", "Numa competição, você…", [
    [RIV, "Quero ganhar de qualquer jeito, e aviso antes."],
    [PAT, "Me divirto tanto que esqueço de contar os pontos."],
    [PRE, "Monto a estratégia do time inteiro."],
    [ADV, "Confiro se as regras estão sendo respeitadas."],
  ]),
  q("aventura", "Aparece uma aventura inesperada. Você…", [
    [RIV, "Topo, desde que eu chegue primeiro."],
    [PAT, "Já estou de patins na porta."],
    [ESQ, "Vou, e levo um mapa que eu mesm{a} desenhei."],
    [GLO, "Vou junto e transformo tudo numa história para contar depois."],
  ]),
];

export const BARBIE: TesteDef = {
  id: "barbie",
  titulo: "Barbie",
  pergunta: "Quem você seria no mundo da Barbie?",
  descricao: "Barbie Estereotipada, Barbie Presidente, Barbie Estranha, Barbie Advogada, Barbie Patinadora, Ken, Outro Ken, Allan, Gloria, Sasha ou Ruth: descubra quem você seria na Barbielândia (e no mundo real).",
  emoji: "",
  cor: "#e0218a",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: BARBIE_CATEGORIAS,
  aviso: "Não tem relação com a Mattel nem com os estúdios do filme. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarCategorias(BARBIE_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, BARBIE_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
