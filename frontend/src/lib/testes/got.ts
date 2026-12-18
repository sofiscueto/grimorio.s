/**
 * Teste "Quem você seria em Game of Thrones?".
 * São 24 personagens (Starks, Lannisters, a corte, a Muralha e além).
 * Formato de perfil (ver perfil.ts): 18 perguntas sobre o jeito de quem responde, sem nada da história, e o resultado é o personagem
 * com o perfil mais parecido.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import type { Categoria, Pergunta, TesteDef } from "./comum";
import { calcularPerfil, montarPerfil, pergunta, type Perfil } from "./perfil";

/** Medalhões em public/images/testes/got/<key>.webp. Ao salvar um novo, acrescente aqui. */
const TODOS = ["jon", "daenerys", "tyrion", "arya", "sansa", "cersei", "jaime", "ned", "robb", "bran", "brienne", "cao", "varys", "mindinho", "joffrey", "margaery", "oberyn", "sam", "davos", "theon", "ygritte", "missandei", "tormund", "melisandre"];
const IMAGENS = new Set<string>(TODOS);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/got/${key}.webp` : undefined);
/** Recortes dos personagens (sem fundo) em public/images/testes/got/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(TODOS);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/got/personagens/${key}.webp` : undefined);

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

export const GOT_CATEGORIAS: Categoria[] = [
  p("jon", "Jon Snow", "O líder que não queria a coroa", "#4a5a6a", "Você faz o certo mesmo quando custa caro. Não procura o poder, mas as pessoas te seguem porque confiam em você, e você carrega essa responsabilidade com seriedade (e um pouco de melancolia)."),
  p("daenerys", "Daenerys Targaryen", "Fogo e propósito", "#c0392b", "Você tem um propósito enorme e uma vontade de ferro. Quer quebrar o que está errado no mundo, inspira multidões e não aceita um não. Só cuidado para o fogo não sair do controle."),
  p("tyrion", "Tyrion Lannister", "Bebe e sabe das coisas", "#c9a227", "Você é a pessoa mais espirituosa da sala, e sabe disso. Lê muito, conversa com todo mundo e usa a inteligência e o humor como armadura. Por trás da ironia existe alguém justo e de coração grande."),
  p("arya", "Arya Stark", "Ninguém manda em mim", "#6a6a6a", "Você é independente, teimos{a} e não aceita a caixinha que o mundo quer para você. Segue o próprio caminho, de preferência [sozinha|sozinho|sozinhe], e nunca esquece quem fez mal a quem você ama."),
  p("sansa", "Sansa Stark", "A estrategista que aprendeu com tudo", "#8a3a5a", "Você observa, aprende e guarda cada lição. Parece calm{a} e educad{a}, mas já entendeu como o jogo funciona e sabe exatamente o que fazer para proteger os seus."),
  p("cersei", "Cersei Lannister", "Tudo pelos seus", "#a01a2a", "Você ama com uma intensidade que assusta e faria qualquer coisa pela sua família. Orgulhos{a} e ambicios{a}, não perdoa uma desfeita e sempre quer estar no comando."),
  p("jaime", "Jaime Lannister", "O cavaleiro em redenção", "#d4a84a", "Você é ousad{a}, confiante e meio arrogante à primeira vista. Mas a vida te mudou, e por trás da pose existe alguém que está aprendendo a escolher o que é certo."),
  p("ned", "Ned Stark", "A honra acima de tudo", "#5a6a7a", "Você é a pessoa da palavra: just{a}, honest{a} e fiel aos seus princípios, mesmo quando seria mais fácil ceder. Fala pouco, protege muito e é o norte moral de quem está em volta."),
  p("robb", "Robb Stark", "O jovem lobo", "#7a4a2a", "Você é corajos{a}, carismátic{a} e nasceu para liderar. Inspira lealdade, vai na frente da batalha e segue o coração, às vezes até quando a estratégia pedia outra coisa."),
  p("bran", "Bran Stark", "O que vê tudo", "#4a6a5a", "Você é [observadora|observador|observadore], calm{a} e parece viver um pouco em outro plano. Enxerga o quadro inteiro, fala pouco e, quando fala, as pessoas param para ouvir."),
  p("brienne", "Brienne de Tarth", "A cavaleira de verdade", "#4a7aa8", "Você é leal, honrad{a} e não quebra uma promessa. Já te subestimaram muito, e você respondeu provando o seu valor com trabalho, disciplina e uma coragem enorme."),
  p("cao", "Sandor Clegane", "O Cão de coração escondido", "#4a3a2a", "Você é dur{a}, diret{a} e sem paciência para frescura. Não liga para cavaleiros nem para promessas bonitas, mas cuida de quem merece, do seu jeito ranzinza."),
  p("varys", "Varys", "Os passarinhos contam tudo", "#8a6aa8", "Você sabe de tudo antes de todo mundo. Discret{a}, paciente e muito bem informad{a}, trabalha nos bastidores e diz que serve ao povo, não aos reis."),
  p("mindinho", "Petyr Baelish", "O caos é uma escada", "#5a7a3a", "Você é estrategista, ambicios{a} e sempre três passos à frente. Sabe o que cada pessoa quer e usa isso a seu favor. Só lembra: nem todo plano dá certo para sempre."),
  p("joffrey", "Joffrey Baratheon", "O rei mimado", "#c08a2a", "Você é o resultado brincadeira mais temido do teste: quer tudo do seu jeito, odeia ser contrariad{a} e adora uma plateia. Use esse amor pelo palco para coisas boas, combinado?"),
  p("margaery", "Margaery Tyrell", "Charme como estratégia", "#6aa84a", "Você conquista qualquer sala com um sorriso. Simpátic{a}, generos{a} com o povo e muito mais espert{a} do que parece, sabe que gentileza também é uma forma de poder."),
  p("oberyn", "Oberyn Martell", "A Víbora Vermelha", "#d07a2a", "Você vive tudo em volume máximo: paixão, festa, ironia e vingança. Charmos{a}, ousad{a} e sem filtro, não se encaixa em regra nenhuma e não quer se encaixar."),
  p("sam", "Samwell Tarly", "O sábio da Patrulha", "#8a7a5a", "Você é gentil, estudios{a} e muito mais corajos{a} do que imagina. Prefere um livro a uma espada, cuida dos amigos e resolve com conhecimento o que os outros tentam na força."),
  p("davos", "Davos Seaworth", "O conselheiro honesto", "#5a6a8a", "Você é humilde, honest{a} e sempre diz a verdade para quem precisa ouvir, mesmo que seja o rei. Leal, sensat{a} e bom de coração, é o conselheiro que todo mundo deveria ter."),
  p("theon", "Theon Greyjoy", "Entre dois lares", "#3a4a5a", "Você vive dividid{a} entre quem esperam que você seja e quem você é. Já errou feio, mas também tem uma capacidade rara de recomeçar e escolher o lado certo no fim."),
  p("ygritte", "Ygritte", "Livre como o Norte", "#c0582a", "Você é livre, diret{a} e não aceita que ninguém te diga como viver. Tem um humor provocador, uma coragem enorme e ama do seu jeito, sem meias palavras."),
  p("missandei", "Missandei", "A voz que fala todas as línguas", "#7a5aa8", "Você é inteligente, leal e muito mais forte do que a calma deixa ver. Aprende rápido, traduz o que ninguém entende e acredita de verdade nas pessoas e nas causas que escolhe."),
  p("tormund", "Tormund", "Barba, risada e lealdade", "#c04a2a", "Você é barulhent{a}, divertid{a} e intens{a} em tudo. Conta as melhores histórias, ri alto, luta junto e é leal até o último gole."),
  p("melisandre", "Melisandre", "A sacerdotisa da fé", "#a01a1a", "Você acredita em algo maior com uma fé que não balança. Misterios{a}, determinad{a} e um pouco intimidante, vê sinais em tudo e faz o que acha necessário para cumprir o seu destino."),
];

/** 18 perguntas sobre o jeito de quem responde, 3 por traço, sem nada da história. */
export const GOT_PERGUNTAS: Pergunta[] = [
  pergunta("o1", "ousadia", "Uma viagem para além da Muralha precisa de voluntários. Você…", [
    [-2, "Fico no castelo, bem aquecid{a}."],
    [-1, "Vou, mas na retaguarda."],
    [1, "Vou e ajudo a montar o acampamento."],
    [2, "Vou na frente."],
  ]),
  pergunta("o2", "ousadia", "Alguém com mais poder que você te provoca em público. Você…", [
    [-2, "Abaixo a cabeça e deixo passar."],
    [-1, "Respondo depois, em particular."],
    [1, "Respondo na hora, com educação."],
    [2, "Aceito o desafio ali mesmo."],
  ]),
  pergunta("o3", "ousadia", "Diante de um risco grande e uma recompensa grande, você…", [
    [-2, "Fico com o que já tenho."],
    [-1, "Só arrisco com tudo bem calculado."],
    [1, "Arrisco se as chances forem razoáveis."],
    [2, "Arrisco tudo."],
  ]),
  pergunta("s1", "social", "Um banquete no castelo. Você está…", [
    [-2, "No meu quarto. Não fui."],
    [-1, "Num canto, com uma pessoa só."],
    [1, "Conversando em algumas mesas."],
    [2, "No centro do salão, contando histórias."],
  ]),
  pergunta("s2", "social", "Depois de um dia cheio de gente, você…", [
    [-2, "Preciso de silêncio total."],
    [-1, "Quero só uma conversa tranquila."],
    [1, "Ainda topo uma taverna."],
    [2, "Quero mais gente ainda."],
  ]),
  pergunta("s3", "social", "Numa viagem longa a cavalo, você…", [
    [-2, "Vou sem falar quase nada."],
    [-1, "Converso só quando puxam assunto."],
    [1, "Puxo conversa de vez em quando."],
    [2, "Falo o caminho inteiro."],
  ]),
  pergunta("c1", "coracao", "Uma decisão importante. O que pesa mais?", [
    [-2, "Só a lógica."],
    [-1, "Principalmente a lógica."],
    [1, "Principalmente o que eu sinto."],
    [2, "Só o coração."],
  ]),
  pergunta("c2", "coracao", "Quando você ama alguém, os outros…", [
    [-2, "Nunca ficam sabendo."],
    [-1, "Percebem pelos detalhes."],
    [1, "Percebem fácil."],
    [2, "Sabem, porque o reino inteiro sabe."],
  ]),
  pergunta("c3", "coracao", "Uma notícia triste chega por corvo. Você…", [
    [-2, "Guardo e sigo com o dia."],
    [-1, "Fico abalad{a}, mas não demonstro."],
    [1, "Preciso de um tempo para mim."],
    [2, "Choro na frente de quem estiver."],
  ]),
  pergunta("r1", "ordem", "Você vai organizar a defesa de um castelo. Você…", [
    [-2, "Improviso quando o inimigo chegar."],
    [-1, "Tenho uma ideia geral e ajusto."],
    [1, "Faço um plano com turnos e postos."],
    [2, "Planejo cada muralha, cada flecha e cada saída."],
  ]),
  pergunta("r2", "ordem", "O que você acha das regras e tradições?", [
    [-2, "Existem para serem quebradas."],
    [-1, "Sigo as que fazem sentido."],
    [1, "Respeito, com algumas exceções."],
    [2, "São o que mantém o mundo de pé."],
  ]),
  pergunta("r3", "ordem", "Os seus aposentos são…", [
    [-2, "Um caos completo."],
    [-1, "Bagunçados, mas eu me acho."],
    [1, "Arrumados."],
    [2, "Impecáveis, cada coisa no lugar."],
  ]),
  pergunta("b1", "bondade", "Um desconhecido pede comida na estrada. Você…", [
    [-2, "Sigo em frente."],
    [-1, "Dou se sobrar."],
    [1, "Divido o que tenho."],
    [2, "Dou tudo e ainda ofereço carona."],
  ]),
  pergunta("b2", "bondade", "Mentir para conseguir o que você quer:", [
    [-2, "Faz parte do jogo."],
    [-1, "Às vezes é necessário."],
    [1, "Só se for para proteger alguém."],
    [2, "Nunca."],
  ]),
  pergunta("b3", "bondade", "Um inimigo derrotado pede misericórdia. Você…", [
    [-2, "Não tenho pena."],
    [-1, "Penso no que ganho poupando."],
    [1, "Poupo, mas fico de olho."],
    [2, "Poupo e dou uma segunda chance."],
  ]),
  pergunta("l1", "lideranca", "O seu grupo precisa de alguém para decidir. Você…", [
    [-2, "Espero alguém decidir."],
    [-1, "Dou a minha opinião e deixo outra pessoa decidir."],
    [1, "Decido, mas ouço todo mundo."],
    [2, "Decido, e pronto."],
  ]),
  pergunta("l2", "lideranca", "Se te oferecessem o trono, você…", [
    [-2, "Recusaria na hora."],
    [-1, "Preferiria ser conselheir{a}."],
    [1, "Aceitaria, se precisassem de mim."],
    [2, "Já estaria sentad{a} nele."],
  ]),
  pergunta("l3", "lideranca", "Numa crise, as pessoas olham para você e…", [
    [-2, "Eu olho para outra pessoa."],
    [-1, "Ajudo quem está no comando."],
    [1, "Organizo quem está perto."],
    [2, "Dou as ordens."],
  ]),
];

/** Perfil de cada personagem: [ousadia, social, coração, ordem, bondade, liderança], de -2 a 2 (ver perfil.ts). */
const PERFIS: Record<string, Perfil> = {
  jon: [1, -1, 1, 1, 2, 2],
  daenerys: [2, 0, 2, 0, 0, 2],
  tyrion: [1, 2, 0, -1, 1, 1],
  arya: [2, -2, -1, -2, 0, -1],
  sansa: [-1, 0, -1, 2, 1, 2],
  cersei: [1, 0, 1, 1, -2, 2],
  jaime: [2, 0, 1, -1, 0, 0],
  ned: [0, -1, 0, 2, 2, 1],
  robb: [2, 1, 1, 0, 1, 2],
  bran: [-2, -2, -2, 1, 0, -1],
  brienne: [1, -1, 0, 2, 2, -1],
  cao: [1, -2, -1, -2, -1, -2],
  varys: [-2, 1, -1, 2, 1, -1],
  mindinho: [-1, 1, -2, 1, -2, 1],
  joffrey: [1, 1, 2, -2, -2, 2],
  margaery: [0, 2, 0, 1, 1, 1],
  oberyn: [2, 2, 2, -1, -1, 0],
  sam: [-2, 0, 1, 0, 2, -2],
  davos: [-1, 0, 0, 1, 2, 0],
  theon: [1, 1, 1, -2, -1, -1],
  ygritte: [2, 0, 1, -2, 0, -1],
  missandei: [-1, 0, 1, 2, 2, -1],
  tormund: [2, 2, 1, -2, 1, 0],
  melisandre: [1, -1, 2, 2, -1, 1],
};

export const GOT: TesteDef = {
  id: "got",
  titulo: "Game of Thrones",
  pergunta: "Quem você seria em Game of Thrones?",
  descricao: "Starks, Lannisters, a corte de Porto Real, a Muralha e além: descubra com quem você mais se parece entre 24 personagens.",
  emoji: "",
  cor: "#b08a3e",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: GOT_CATEGORIAS,
  aviso: "Não tem relação com a HBO nem com George R. R. Martin. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarPerfil(GOT_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularPerfil(escolhas, PERFIS);
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
