/**
 * Teste "Qual vilão de Gotham você seria?" (universo DC, o lado "do mal"). Formato "categorias".
 * São 8 vilões. Formato de perfil (ver perfil.ts): 12 perguntas sobre o jeito de quem responde, sem nada da história,
 * e o resultado é o personagem com o perfil mais parecido.
 * O tom é de brincadeira: cada vilão vira um traço de personalidade, nada de violência.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import type { Categoria, Pergunta, TesteDef } from "./comum";
import { calcularPerfil, montarPerfil, pergunta, type Perfil } from "./perfil";

const COR = "coringa", ARL = "arlequina", HER = "hera", GAT = "gata", CHA = "charada", PIN = "pinguim", DUA = "duas-caras", ESP = "espantalho";

/** Ilustrações já salvas em public/images/testes/gotham/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["coringa", "arlequina", "hera", "gata", "charada", "pinguim", "duas-caras", "espantalho"]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/gotham/${key}.webp` : undefined);
/** Recortes dos personagens em public/images/testes/gotham/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(["coringa", "arlequina", "hera", "gata", "charada", "pinguim", "duas-caras", "espantalho"]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/gotham/personagens/${key}.webp` : undefined);
/** Agachados ficam pequenos no mesmo espaço: aumentam. */
const ESCALA: Record<string, number> = { gata: 1.35 };

export const GOTHAM_CATEGORIAS: Categoria[] = [
  {
    key: COR,
    imagem: imagem(COR),
    personagem: personagem(COR),
    personagemEscala: ESCALA[COR],
    name: "Coringa",
    sub: "O caos que dá risada",
    emoji: "",
    color: "#7a3fbf",
    description: "Você é imprevisível, teatral e tem um humor que ninguém acompanha. Odeia rotina, ama uma plateia e transforma qualquer situação séria numa piada. Ninguém nunca sabe o que você vai fazer, nem você.",
  },
  {
    key: ARL,
    imagem: imagem(ARL),
    personagem: personagem(ARL),
    personagemEscala: ESCALA[ARL],
    name: "Arlequina",
    sub: "O caos com coração",
    emoji: "",
    color: "#d64585",
    description: "Você é colorid{a}, engraçad{a} e muito mais inteligente do que parece. Intens{a} em tudo, ama sem freio, ri de si mesm{a} e aprendeu que se libertar de quem te faz mal é o maior dos poderes.",
  },
  {
    key: HER,
    imagem: imagem(HER),
    personagem: personagem(HER),
    personagemEscala: ESCALA[HER],
    name: "Hera Venenosa",
    sub: "A natureza que se defende",
    emoji: "",
    color: "#2f9a4a",
    description: "Você é magnétic{a}, independente e [defensora|defensor|defensore] da natureza. Prefere plantas a muita gente, tem um charme que ninguém resiste e protege o que ama com unhas, dentes e espinhos.",
  },
  {
    key: GAT,
    imagem: imagem(GAT),
    personagem: personagem(GAT),
    personagemEscala: ESCALA[GAT],
    name: "Mulher-Gato",
    sub: "A ladra elegante de coração dividido",
    emoji: "",
    color: "#5a4a8a",
    description: "Você é elegância, independência e mistério. Ágil e espert{a}, segue as próprias regras, não gosta de dever nada a ninguém e, quando decide ajudar, ninguém faz melhor.",
  },
  {
    key: CHA,
    imagem: imagem(CHA),
    personagem: personagem(CHA),
    personagemEscala: ESCALA[CHA],
    name: "Charada",
    sub: "A mente que adora um enigma",
    emoji: "",
    color: "#3fa83a",
    description: "Você é a pessoa mais inteligente da sala, e gosta que saibam disso. Ama enigmas, quebra-cabeças e jogos de lógica, deixa pistas em tudo e se sente ótim{a} quando alguém finalmente entende o seu raciocínio.",
  },
  {
    key: PIN,
    imagem: imagem(PIN),
    personagem: personagem(PIN),
    personagemEscala: ESCALA[PIN],
    name: "Pinguim",
    sub: "O negociante que sempre sai ganhando",
    emoji: "",
    color: "#3d3d4a",
    description: "Você é ambição, estratégia e elegância à moda antiga. Sabe negociar como ninguém, conhece todo mundo que importa e nunca esquece quem duvidou de você. Começou por baixo e faz questão de chegar ao topo.",
  },
  {
    key: DUA,
    imagem: imagem(DUA),
    personagem: personagem(DUA),
    personagemEscala: ESCALA[DUA],
    name: "Duas-Caras",
    sub: "Dois lados de uma mesma moeda",
    emoji: "",
    color: "#8a6a3a",
    description: "Você tem dois lados bem fortes: um muito justo e outro muito intenso. Leva a justiça a sério, sofre para decidir e às vezes deixa a sorte escolher por você. Quem te conhece sabe que os dois lados são verdadeiros.",
  },
  {
    key: ESP,
    imagem: imagem(ESP),
    personagem: personagem(ESP),
    personagemEscala: ESCALA[ESP],
    name: "Espantalho",
    sub: "O estudioso dos medos",
    emoji: "",
    color: "#a0632b",
    description: "Você é calm{a}, [observadora|observador|observadore] e um pouco [assustadora|assustador|assustadore] sem querer. Entende o que as pessoas sentem antes delas, ama psicologia e histórias de terror e sabe exatamente o que tira cada um do sério.",
  },
];

/** 12 perguntas sobre o jeito de quem responde, 2 por traço, sem nada da história. */
export const GOTHAM_PERGUNTAS: Pergunta[] = [
  pergunta("o1", "ousadia", "Você está numa cidade grande à noite, sem planos. Você…", [
    [-2, "Volto para o hotel."],
    [-1, "Dou uma volta perto."],
    [1, "Exploro um bairro novo."],
    [2, "Vou onde me disseram para não ir."],
  ]),
  pergunta("o2", "ousadia", "Uma aposta alta com chance de perder tudo. Você…", [
    [-2, "Não aposto."],
    [-1, "Aposto pouco."],
    [1, "Aposto uma boa parte."],
    [2, "Tudo."],
  ]),
  pergunta("s1", "social", "Te convidam para um baile de gala. Você…", [
    [-2, "Não vou."],
    [-1, "Fico num canto observando."],
    [1, "Converso com algumas pessoas."],
    [2, "Sou o centro das atenções."],
  ]),
  pergunta("s2", "social", "Sua vida ideal tem…", [
    [-2, "Quase ninguém por perto."],
    [-1, "Pouca gente, bem escolhida."],
    [1, "Um bom grupo de amigos."],
    [2, "Gente para todo lado."],
  ]),
  pergunta("c1", "coracao", "Alguém te decepciona. Você…", [
    [-2, "Anoto e sigo. Fica registrado."],
    [-1, "Penso friamente no que fazer."],
    [1, "Fico mal por dias."],
    [2, "Explodo na hora."],
  ]),
  pergunta("c2", "coracao", "Suas decisões são guiadas por…", [
    [-2, "Cálculo."],
    [-1, "Mais cálculo que sentimento."],
    [1, "Mais sentimento que cálculo."],
    [2, "Puro sentimento."],
  ]),
  pergunta("r1", "ordem", "Seu jeito de conseguir o que quer é…", [
    [-2, "No improviso."],
    [-1, "Com uma ideia geral."],
    [1, "Com um plano."],
    [2, "Com um plano detalhado, pensado há meses."],
  ]),
  pergunta("r2", "ordem", "Imprevistos te deixam…", [
    [-2, "Animad{a}. Adoro."],
    [-1, "Tranquil{a}."],
    [1, "Incomodad{a}."],
    [2, "Furios{a}. Nada deveria fugir do plano."],
  ]),
  pergunta("b1", "bondade", "Você pode subir na vida passando por cima de alguém. Você…", [
    [-2, "Passo."],
    [-1, "Passo, mas com um pouco de culpa."],
    [1, "Procuro outro caminho."],
    [2, "Nunca. Prefiro não subir."],
  ]),
  pergunta("b2", "bondade", "Alguém deixa cair dinheiro na rua sem perceber. Você…", [
    [-2, "Pego e guardo."],
    [-1, "Penso um pouco antes de devolver."],
    [1, "Chamo a pessoa e devolvo."],
    [2, "Corro atrás dela até devolver."],
  ]),
  pergunta("l1", "lideranca", "Num grupo, você prefere…", [
    [-2, "Seguir alguém."],
    [-1, "Ser o braço direito."],
    [1, "Dividir o comando."],
    [2, "Mandar."],
  ]),
  pergunta("l2", "lideranca", "Quando discordam de você, você…", [
    [-2, "Cedo."],
    [-1, "Argumento um pouco e cedo."],
    [1, "Insisto até convencer."],
    [2, "Faço do meu jeito de qualquer forma."],
  ]),
];

/** Perfil de cada personagem: [ousadia, social, coração, ordem, bondade, liderança], de -2 a 2 (ver perfil.ts). */
const PERFIS: Record<string, Perfil> = {
  coringa: [2, 2, 1, -2, -2, 1],
  arlequina: [2, 2, 2, -2, 0, -1],
  hera: [1, -2, 2, 0, -2, 0],
  gata: [2, -1, 0, -2, 0, -2],
  charada: [0, 0, -2, 2, -1, 1],
  pinguim: [0, 1, -1, 1, -2, 2],
  "duas-caras": [-1, -1, 2, 1, 2, 1],
  espantalho: [-1, -2, -2, 2, -2, 0],
};

export const GOTHAM: TesteDef = {
  id: "gotham",
  titulo: "DC: Vilões de Gotham",
  pergunta: "Qual vilão de Gotham você seria?",
  descricao: "Coringa, Arlequina, Hera Venenosa, Mulher-Gato, Charada, Pinguim, Duas-Caras ou Espantalho: descubra o seu lado \"do mal\" e compare com seus amigos.",
  emoji: "",
  cor: "#6a3fa0",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: GOTHAM_CATEGORIAS,
  aviso: "Não tem relação com a DC Comics nem com a Warner Bros. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarPerfil(GOTHAM_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularPerfil(escolhas, PERFIS);
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
