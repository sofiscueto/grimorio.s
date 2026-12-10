/**
 * Teste "Qual monstro de Monster High você seria?" (universo de Monster High). Formato "categorias".
 * Perguntas originais: 12 perguntas × 6 opções, uma de cada personagem (cada uma aparece 12 vezes).
 * Palavras que mudam com o gênero vêm marcadas como no Meio-Sangue ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const DRA = "draculaura", FRA = "frankie", CLA = "clawdeen", CLE = "cleo", LAG = "lagoona", GHO = "ghoulia";

/** Ilustrações já salvas em public/images/testes/monster/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([
  "clawdeen", "cleo", "draculaura", "frankie", "ghoulia", "lagoona",
]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/monster/${key}.webp` : undefined);
/** Recortes dos personagens (sem fundo) em public/images/testes/monster/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(["clawdeen", "cleo", "draculaura", "frankie", "ghoulia", "lagoona"]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/monster/personagens/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const MONSTER_CATEGORIAS: Categoria[] = [
  {
    key: DRA,
    imagem: imagem(DRA),
    personagem: personagem(DRA),
    name: "Draculaura",
    sub: "A filha do Drácula",
    emoji: "",
    color: "#e85aa8",
    description: "Você é doçura com um toque gótico. Romântic{a}, otimista e muito carinhos{a}, abraça todo mundo, ama tudo que é rosa e defende que ninguém precisa morder para ser forte.",
  },
  {
    key: FRA,
    imagem: imagem(FRA),
    personagem: personagem(FRA),
    name: "Frankie Stein",
    sub: "A filha do Frankenstein",
    emoji: "",
    color: "#4fbf8a",
    description: "Você é curiosidade e entusiasmo em forma de faísca. Nov{a} em tudo e sem medo de errar, acredita que as diferenças são o que deixam a gente incrível, e luta para que todo mundo se aceite.",
  },
  {
    key: CLA,
    imagem: imagem(CLA),
    personagem: personagem(CLA),
    name: "Clawdeen Wolf",
    sub: "A filha do Lobisomem",
    emoji: "",
    color: "#8a4fbf",
    description: "Você é confiança, estilo e lealdade de matilha. Ousad{a} e franc{a}, tem um olho ótimo para moda, fala o que pensa e é sempre quem sai primeiro em defesa da turma.",
  },
  {
    key: CLE,
    imagem: imagem(CLE),
    personagem: personagem(CLE),
    name: "Cleo de Nile",
    sub: "A filha da Múmia",
    emoji: "",
    color: "#d4a017",
    description: "Você nasceu para brilhar. Determinad{a}, elegante e um pouco [mandona|mandão|mandone], gosta de estar no comando, mas por trás da pose de realeza tem um coração que cuida muito de quem ama.",
  },
  {
    key: LAG,
    imagem: imagem(LAG),
    personagem: personagem(LAG),
    name: "Lagoona Blue",
    sub: "A filha do Monstro do Mar",
    emoji: "",
    color: "#2f9fd6",
    description: "Você é leveza, calma e amor pela natureza. Tranquil{a} e espontâne{a}, adora o mar, os esportes e as causas do planeta, e deixa qualquer ambiente mais relaxado.",
  },
  {
    key: GHO,
    imagem: imagem(GHO),
    personagem: personagem(GHO),
    name: "Ghoulia Yelps",
    sub: "A filha dos Zumbis",
    emoji: "",
    color: "#5b8fd6",
    description: "Você é a mente mais brilhante da escola. Inteligente, quiet{a} e leal, fala pouco, mas quando fala resolve, e guarda uma paixão secreta por quadrinhos e jogos.",
  },
];

export const MONSTER_PERGUNTAS: Pergunta[] = [
  q("intervalo", "No intervalo, você costuma estar…", [
    ["draculaura", "Conversando sobre quem está gostando de quem."],
    ["ghoulia", "Lendo alguma coisa, e só levanto o olho se a conversa for boa."],
    ["frankie", "Perguntando sobre tudo para quem chegou agora, porque quero entender o lugar."],
    ["lagoona", "Do lado de fora, sem pressa nenhuma."],
    ["clawdeen", "Defendendo um amigo que alguém resolveu provocar."],
    ["cleo", "Decidindo o que o grupo vai fazer no fim de semana."],
  ]),
  q("estilo", "Alguém elogia a sua roupa. Qual é a sua reação mais provável?", [
    ["draculaura", "Fico toda feliz e devolvo com três elogios."],
    ["ghoulia", "Agradeço, meio sem graça. Nem pensei muito nela."],
    ["frankie", "Conto a história inteira de onde veio cada peça."],
    ["lagoona", "Rio. Peguei a primeira coisa confortável que vi."],
    ["clawdeen", "Agradeço, e já dou umas dicas de como a pessoa usaria algo parecido."],
    ["cleo", "Agradeço. Sei que está bonita, foi pensada para isso."],
  ]),
  q("cor", "Qual destas frases você usaria como legenda de uma foto sua?", [
    ["draculaura", "Coração mole, mas mordida firme."],
    ["ghoulia", "Pensando demais, como sempre."],
    ["frankie", "Primeira vez em tudo e amando cada segundo."],
    ["lagoona", "Sem pressa, sem drama."],
    ["clawdeen", "Quem mexe com os meus, mexe comigo."],
    ["cleo", "Não é arrogância, é padrão."],
  ]),
  q("medo", "O que mais te machucaria?", [
    ["draculaura", "Descobrir que alguém que eu adoro não gosta de mim de verdade."],
    ["ghoulia", "Ser subestimad{a} porque não falo muito."],
    ["frankie", "Ser tratad{a} como estranh{a} só por ser diferente."],
    ["lagoona", "Ver um lugar que eu amo ser destruído por descuido."],
    ["clawdeen", "Ver alguém da minha família sendo humilhado."],
    ["cleo", "Perder o respeito que demorei para conquistar."],
  ]),
  q("defeito", "Qual crítica você já ouviu mais de uma vez?", [
    ["draculaura", "Você confia em todo mundo rápido demais."],
    ["ghoulia", "Você esquece de responder as mensagens."],
    ["frankie", "Você fala antes de pensar."],
    ["lagoona", "Você deixa tudo para depois."],
    ["clawdeen", "Você perde a paciência fácil."],
    ["cleo", "Você quer mandar em tudo."],
  ]),
  q("amizade", "O que você mais oferece numa amizade?", [
    ["draculaura", "Carinho e incentivo. Faço festa para cada conquista sua."],
    ["ghoulia", "Lealdade em silêncio. Apareço quando importa."],
    ["frankie", "Entusiasmo. Topo qualquer coisa nova com você."],
    ["lagoona", "Calma. Comigo ninguém precisa fingir nada."],
    ["clawdeen", "Proteção. Ninguém fala mal de você perto de mim."],
    ["cleo", "Portas abertas. Se eu gosto de você, você entra em qualquer lugar."],
  ]),
  q("pet", "Que tipo de bicho de estimação combina com você?", [
    ["draculaura", "Um bichinho carente que dorme no meu colo."],
    ["ghoulia", "Um bicho quieto que não exige muito."],
    ["frankie", "Um bicho meio esquisito que ninguém queria adotar."],
    ["lagoona", "Um bicho que eu resgatei e que vive solto pelo quintal."],
    ["clawdeen", "Um cachorro grande e protetor."],
    ["cleo", "Um bicho de raça, cheio de personalidade e manias."],
  ]),
  q("sonho", "Se você pudesse mudar uma coisa no mundo, seria…", [
    ["draculaura", "Que as pessoas fossem mais gentis umas com as outras."],
    ["ghoulia", "Que as pessoas lessem mais antes de opinar."],
    ["frankie", "Que ninguém precisasse esconder quem é."],
    ["lagoona", "Que cuidassem melhor da natureza."],
    ["clawdeen", "Que o talento de cada um fosse levado a sério."],
    ["cleo", "Que as coisas fossem feitas direito, para variar."],
  ]),
  q("problema", "Uma amiga chega chorando. O que você faz primeiro?", [
    ["draculaura", "Abraço e só depois pergunto o que houve."],
    ["ghoulia", "Escuto tudo e depois aponto onde está o problema."],
    ["frankie", "Pergunto mil coisas, porque quero entender direito."],
    ["lagoona", "Levo ela para dar uma volta e respirar."],
    ["clawdeen", "Pergunto quem fez isso. Na hora."],
    ["cleo", "Digo para ela se recompor e já monto um plano."],
  ]),
  q("superpoder", "Num trabalho em grupo, você é quem…", [
    ["draculaura", "Mantém todo mundo motivado com mensagem de apoio."],
    ["ghoulia", "Faz a parte difícil sem alarde."],
    ["frankie", "Tem a ideia mais diferente."],
    ["lagoona", "Acalma quando a coisa aperta."],
    ["clawdeen", "Cuida da apresentação e do visual."],
    ["cleo", "Divide as tarefas e cobra os prazos."],
  ]),
  q("festa", "Você está organizando uma festa. Qual é a sua prioridade?", [
    ["draculaura", "Que todo mundo se sinta convidado e querido."],
    ["ghoulia", "Que tenha um cantinho para quem quer conversar sem barulho."],
    ["frankie", "Que tenha algo inesperado que ninguém viu antes."],
    ["lagoona", "Que seja ao ar livre e sem cerimônia."],
    ["clawdeen", "Que o visual esteja impecável."],
    ["cleo", "Que seja a festa de que todo mundo vai falar na segunda."],
  ]),
  q("materia", "Qual destes elogios você mais gostaria de ouvir?", [
    ["draculaura", "Você faz as pessoas se sentirem amadas."],
    ["ghoulia", "Você é mais inteligente do que deixa parecer."],
    ["frankie", "Você é corajos{a} de ser quem é."],
    ["lagoona", "Do seu lado tudo fica mais leve."],
    ["clawdeen", "Você tem um talento que ninguém mais tem."],
    ["cleo", "Você nasceu para liderar."],
  ]),
];

export const MONSTER: TesteDef = {
  id: "monster",
  titulo: "Monster High",
  pergunta: "Qual monstro de Monster High você seria?",
  descricao: "Draculaura, Frankie, Clawdeen, Cleo, Lagoona ou Ghoulia: descubra qual monstro da escola mais assustadora combina com você.",
  emoji: "",
  cor: "#d6297a",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: MONSTER_CATEGORIAS,
  aviso: "Não tem relação com a Mattel. Monster High pertence aos seus donos.",
  montar: (rand) => montarCategorias(MONSTER_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, MONSTER_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
