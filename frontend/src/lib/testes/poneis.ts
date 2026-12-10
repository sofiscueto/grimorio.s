/**
 * Teste "Qual pônei você seria?" (universo de My Little Pony: A Amizade é Mágica). Formato "categorias".
 * Perguntas originais: 12 perguntas × 6 opções, uma de cada pônei (cada uma aparece 12 vezes).
 * Palavras que mudam com o gênero vêm marcadas como no Meio-Sangue ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const TWI = "twilight", RAI = "rainbow", PIN = "pinkie", RAR = "rarity", APP = "applejack", FLU = "fluttershy";

/** Ilustrações já salvas em public/images/testes/poneis/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([
  "applejack", "fluttershy", "pinkie", "rainbow", "rarity", "twilight",
]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/poneis/${key}.webp` : undefined);
/** Recortes dos personagens (sem fundo) em public/images/testes/poneis/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(["applejack", "fluttershy", "pinkie", "rainbow", "rarity", "twilight"]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/poneis/personagens/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const PONEIS_CATEGORIAS: Categoria[] = [
  {
    key: TWI,
    imagem: imagem(TWI),
    personagem: personagem(TWI),
    name: "Twilight Sparkle",
    sub: "O Elemento da Magia",
    emoji: "",
    color: "#8e5bd6",
    description: "Você ama aprender, organizar e entender como tudo funciona. Estudios{a} e responsável, descobriu que a maior magia de todas é a amizade, e é quem une a turma.",
  },
  {
    key: RAI,
    imagem: imagem(RAI),
    personagem: personagem(RAI),
    name: "Rainbow Dash",
    sub: "O Elemento da Lealdade",
    emoji: "",
    color: "#3fa9f5",
    description: "Você é velocidade, coragem e um pouquinho de exibição. Competitiv{a} e destemid{a}, nunca abandona um amigo, mesmo quando isso custa o seu sonho.",
  },
  {
    key: PIN,
    imagem: imagem(PIN),
    personagem: personagem(PIN),
    name: "Pinkie Pie",
    sub: "O Elemento do Riso",
    emoji: "",
    color: "#f06aa8",
    description: "Você transforma qualquer dia numa festa. Animad{a}, criativ{a} e cheia de energia, lembra do aniversário de todo mundo e faz de tudo para ver os amigos sorrindo.",
  },
  {
    key: RAR,
    imagem: imagem(RAR),
    personagem: personagem(RAR),
    name: "Rarity",
    sub: "O Elemento da Generosidade",
    emoji: "",
    color: "#5c6bc0",
    description: "Você tem bom gosto, elegância e um coração generoso. Caprichos{a} em tudo, cria coisas lindas e não pensa duas vezes antes de dar o melhor que tem para quem ama.",
  },
  {
    key: APP,
    imagem: imagem(APP),
    personagem: personagem(APP),
    name: "Applejack",
    sub: "O Elemento da Honestidade",
    emoji: "",
    color: "#e8912d",
    description: "Você é trabalho duro, família e verdade dita na cara. Prátic{a} e confiável, segura as pontas quando a coisa aperta e não sabe mentir nem para se livrar de uma encrenca.",
  },
  {
    key: FLU,
    imagem: imagem(FLU),
    personagem: personagem(FLU),
    name: "Fluttershy",
    sub: "O Elemento da Bondade",
    emoji: "",
    color: "#e9c74a",
    description: "Você é gentileza em forma de gente. Tímid{a} e delicad{a}, cuida dos bichos e das pessoas com um carinho enorme, e quando precisa defender alguém, descobre uma coragem que ninguém esperava.",
  },
];

export const PONEIS_PERGUNTAS: Pergunta[] = [
  q("tarde", "Você ganhou uma tarde livre, sem ninguém te pedindo nada. Como ela termina?", [
    ["twilight", "Com uma lista riscada e a sensação de ter aprendido alguma coisa."],
    ["rainbow", "Suad{a} e com a sensação de que bati meu próprio recorde."],
    ["pinkie", "Com gente que eu nem conhecia de manhã virando meus amigos."],
    ["rarity", "Com alguma coisa bonita que eu fiz e que ninguém tinha pedido."],
    ["applejack", "Com aquela tarefa chata finalmente resolvida, e eu satisfeit{a}."],
    ["fluttershy", "Em silêncio, em paz, sem ter precisado falar com ninguém."],
  ]),
  q("problema", "O grupo está diante de um problema que ninguém sabe resolver. Qual é o seu primeiro impulso?", [
    ["twilight", "Pesquisar como outras pessoas já resolveram isso antes."],
    ["rainbow", "Partir para a ação. A gente descobre no caminho."],
    ["pinkie", "Aliviar o clima, porque gente nervosa não pensa direito."],
    ["rarity", "Pensar numa solução que não deixe tudo uma bagunça depois."],
    ["applejack", "Arregaçar as mangas e fazer o que precisa ser feito, mesmo cansativo."],
    ["fluttershy", "Esperar alguém dar a ideia e ajudar do jeito que eu puder."],
  ]),
  q("defeito", "Qual dessas frases alguém próximo diria sobre você num dia ruim?", [
    ["twilight", "Você se cobra demais e surta quando foge do plano."],
    ["rainbow", "Você não sabe perder, nem num jogo besta."],
    ["pinkie", "Você não percebe quando é hora de parar."],
    ["rarity", "Você transforma qualquer contratempo numa tragédia."],
    ["applejack", "Você é teimos{a} e não aceita ajuda nem quando precisa."],
    ["fluttershy", "Você diz sim para tudo e depois fica sobrecarregad{a}."],
  ]),
  q("presente", "Um amigo faz aniversário amanhã e você esqueceu. O que você faz?", [
    ["twilight", "Pesquiso a noite inteira até achar algo que tenha a ver com ele."],
    ["rainbow", "Levo para um programa diferente, algo que dê um friozinho na barriga."],
    ["pinkie", "Junto todo mundo em cima da hora e faço surpresa."],
    ["rarity", "Faço algo com as minhas mãos, nem que eu vire a noite."],
    ["applejack", "Admito que esqueci e compenso ajudando ele no que precisar."],
    ["fluttershy", "Escrevo um bilhete carinhoso. Ele vai entender."],
  ]),
  q("medo", "Qual dessas situações tira mais o seu sono?", [
    ["twilight", "Ser cobrad{a} por algo que eu deveria saber e não sei."],
    ["rainbow", "Ficar para trás enquanto todo mundo avança."],
    ["pinkie", "Perceber que me deixaram de fora de um plano."],
    ["rarity", "Me dedicar muito a algo e ninguém dar valor."],
    ["applejack", "Decepcionar alguém que conta comigo."],
    ["fluttershy", "Ter que confrontar alguém cara a cara."],
  ]),
  q("festa", "Você está numa festa onde conhece pouca gente. Onde te encontram?", [
    ["twilight", "Conversando a fundo com uma única pessoa sobre um assunto que me interessa."],
    ["rainbow", "No meio de uma aposta ou brincadeira que eu mesm{a} comecei."],
    ["pinkie", "Apresentando gente para gente. Saio de lá com dez contatos novos."],
    ["rarity", "Elogiando alguém e reparando em cada detalhe da decoração."],
    ["applejack", "Ajudando o dono da casa a repor as coisas."],
    ["fluttershy", "Perto do cachorro da casa, bem mais à vontade."],
  ]),
  q("talento", "No trabalho ou na escola, você é reconhecid{a} por…", [
    ["twilight", "Ser quem mais se prepara."],
    ["rainbow", "Ser rápid{a} e não ter medo de arriscar."],
    ["pinkie", "Deixar qualquer ambiente mais leve."],
    ["rarity", "Ter bom gosto e caprichar no acabamento."],
    ["applejack", "Ser de confiança e cumprir o que promete."],
    ["fluttershy", "Ter paciência com quem ninguém tem."],
  ]),
  q("amizade", "O que faria você se afastar de um amigo?", [
    ["twilight", "Ele parar de querer crescer e só repetir os mesmos erros."],
    ["rainbow", "Ele me abandonar num momento difícil."],
    ["pinkie", "Ele não ter mais alegria nenhuma quando a gente se vê."],
    ["rarity", "Ele ser mesquinho e nunca retribuir nada."],
    ["applejack", "Ele mentir para mim, mesmo que seja coisa pequena."],
    ["fluttershy", "Ele ser grosso com quem não pode se defender."],
  ]),
  q("dia-chuvoso", "Você precisa esperar três horas numa sala sem internet. O que faz?", [
    ["twilight", "Tiro um caderno e organizo os planos da semana."],
    ["rainbow", "Fico inquiet{a}, ando de um lado para o outro, invento um desafio."],
    ["pinkie", "Puxo conversa com quem estiver do lado."],
    ["rarity", "Reparo em tudo e penso em como deixaria aquela sala mais bonita."],
    ["applejack", "Procuro alguma coisa útil para fazer enquanto isso."],
    ["fluttershy", "Fico tranquil{a}. Gosto de um pouco de silêncio."],
  ]),
  q("briga", "Dois amigos seus brigaram feio. Qual é a sua parte?", [
    ["twilight", "Entender o que deu errado para não acontecer de novo."],
    ["rainbow", "Ficar do lado de quem eu acho que tem razão, sem ficar em cima do muro."],
    ["pinkie", "Juntar os dois num programa até eles esquecerem a briga."],
    ["rarity", "Lembrar a cada um o que o outro já fez de bom por ele."],
    ["applejack", "Falar a verdade para os dois, mesmo que nenhum goste."],
    ["fluttershy", "Ouvir cada um em particular, com calma."],
  ]),
  q("lugar", "Ao montar o seu quarto, o que não pode faltar?", [
    ["twilight", "Um lugar para cada coisa, e tudo no lugar."],
    ["rainbow", "Espaço livre. Não aguento ambiente apertado."],
    ["pinkie", "Cor, fotos dos amigos e coisa pendurada na parede."],
    ["rarity", "Uma peça especial que faça a pessoa parar e olhar."],
    ["applejack", "Coisas que duram e que alguém da família me deu."],
    ["fluttershy", "Plantas, luz baixa e um cantinho aconchegante."],
  ]),
  q("sonho", "Daqui a dez anos, o que faria você se sentir realizad{a}?", [
    ["twilight", "Ser referência no que eu faço e poder ensinar alguém."],
    ["rainbow", "Ser reconhecid{a} como [a melhor|o melhor|e melhor] em alguma coisa."],
    ["pinkie", "Olhar em volta e ver muita gente feliz por minha causa."],
    ["rarity", "Ver o meu trabalho admirado por quem eu admiro."],
    ["applejack", "Ver minha família estável e bem cuidada."],
    ["fluttershy", "Ter uma vida calma ao lado de quem eu amo."],
  ]),
];

export const PONEIS: TesteDef = {
  id: "poneis",
  titulo: "My Little Pony",
  pergunta: "Qual pônei você seria?",
  descricao: "Twilight, Rainbow Dash, Pinkie Pie, Rarity, Applejack ou Fluttershy: descubra qual Elemento da Harmonia combina com você.",
  emoji: "",
  cor: "#c26fe0",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: PONEIS_CATEGORIAS,
  aviso: "Não tem relação com a Hasbro. My Little Pony pertence aos seus donos.",
  montar: (rand) => montarCategorias(PONEIS_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, PONEIS_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
