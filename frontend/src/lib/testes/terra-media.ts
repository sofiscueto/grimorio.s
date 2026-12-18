/**
 * Teste "Qual povo da Terra-média seria o seu?" (universo de O Senhor dos Anéis). Formato "categorias".
 * Perguntas originais: 12 perguntas × 5 opções, uma de cada povo (cada povo aparece 12 vezes).
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const HOB = "hobbit", ELF = "elfo", ANA = "anao", HOM = "homem", MAG = "mago";

/** Ilustrações já salvas em public/images/testes/terra-media/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([
  "anao", "elfo", "hobbit", "homem", "mago",
]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/terra-media/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const TERRA_MEDIA_CATEGORIAS: Categoria[] = [
  {
    key: HOB,
    imagem: imagem(HOB),
    name: "Hobbit",
    sub: "O coração do Condado",
    emoji: "",
    color: "#6aa84f",
    description: "Você ama o simples: comida boa, casa quentinha e gente querida por perto. Parece pacato, mas guarda uma coragem que só aparece quando alguém precisa, e aí ninguém segura.",
  },
  {
    key: ELF,
    imagem: imagem(ELF),
    name: "Elfo",
    sub: "Beleza, memória e sabedoria",
    emoji: "",
    color: "#6fa8dc",
    description: "Você enxerga longe, sente o mundo com profundidade e tem um senso de beleza que encanta. Pensa no longo prazo, guarda memórias com carinho e prefere a calma ao barulho.",
  },
  {
    key: ANA,
    imagem: imagem(ANA),
    name: "Anão",
    sub: "Força, ofício e lealdade",
    emoji: "",
    color: "#c27c3a",
    description: "Você é teimosia boa, trabalho bem feito e lealdade de pedra. Valoriza a tradição, fala o que pensa e não abandona um amigo nem no fundo da mina.",
  },
  {
    key: HOM,
    imagem: imagem(HOM),
    name: "Homem",
    sub: "Coragem e escolha",
    emoji: "",
    color: "#c0504d",
    description: "Você vive com intensidade, sabe que o tempo é curto e por isso faz cada escolha valer. Pode errar, mas sempre se levanta, e é nos momentos difíceis que mostra quem é.",
  },
  {
    key: MAG,
    imagem: imagem(MAG),
    name: "Mago",
    sub: "O guia que vê além",
    emoji: "",
    color: "#8e7cc3",
    description: "Você é quem orienta, aconselha e aparece na hora certa. Curios{a}, paciente e um pouco misterios{a}, prefere acender a coragem dos outros a resolver tudo sozinh{a}.",
  },
];

export const TERRA_MEDIA_PERGUNTAS: Pergunta[] = [
  q("manha", "Como é a sua manhã ideal de domingo?", [
    ["hobbit", "Café da manhã demorado, depois outro café da manhã."],
    ["homem", "Acordar cedo e já adiantar algo que vai me fazer bem a semana inteira."],
    ["elfo", "Caminhar sozinh{a} enquanto o dia ainda está silencioso."],
    ["mago", "Visitar alguém que não vejo há tempos, sem avisar."],
    ["anao", "Consertar alguma coisa com as minhas próprias mãos."],
  ]),
  q("defeito", "Qual é o seu defeito mais honesto?", [
    ["hobbit", "Resisto a qualquer mudança na minha rotina."],
    ["homem", "Quero tanto vencer que às vezes me perco no caminho."],
    ["elfo", "Pareço distante, como se estivesse acima de tudo."],
    ["mago", "Dou conselhos que ninguém pediu, e meio enigmáticos."],
    ["anao", "Não esqueço uma ofensa. Nunca."],
  ]),
  q("viagem", "Te chamam para uma viagem longa, de última hora. Você…", [
    ["hobbit", "Recuso na hora. Depois aceito, porque fiquei curios{a}."],
    ["homem", "Aceito se a viagem tiver um propósito que valha a pena."],
    ["elfo", "Aceito, desde que o caminho seja bonito."],
    ["mago", "Já sabia que iam me chamar. A mala está pronta."],
    ["anao", "Aceito se tiver algo para conquistar ou recuperar no fim."],
  ]),
  q("talento", "No que você é [boa|bom|boe] de verdade?", [
    ["hobbit", "Em fazer as pessoas se sentirem em casa."],
    ["homem", "Em liderar quando a coisa aperta."],
    ["elfo", "Em perceber detalhes e beleza que os outros não veem."],
    ["mago", "Em ver o quadro inteiro antes de todo mundo."],
    ["anao", "Em fazer coisas que duram a vida toda."],
  ]),
  q("presente", "Que presente você mais gostaria de receber?", [
    ["hobbit", "Uma cesta de coisas gostosas e uma tarde livre para comer tudo."],
    ["homem", "Uma oportunidade de mostrar do que sou capaz."],
    ["elfo", "Algo antigo e bonito, que já passou por muitas mãos."],
    ["mago", "Uma conversa longa com alguém mais sábio que eu."],
    ["anao", "Uma ferramenta de qualidade que dure para sempre."],
  ]),
  q("fim", "Depois de uma grande conquista, o que você faz?", [
    ["hobbit", "Volto para casa e conto a história para quem quiser ouvir."],
    ["homem", "Comemoro, e já começo a pensar no próximo passo."],
    ["elfo", "Fico em silêncio, pensando em tudo que mudou."],
    ["mago", "Vou embora discretamente. Meu trabalho ali acabou."],
    ["anao", "Faço uma festa barulhenta para quem lutou comigo."],
  ]),
  q("medo", "O que mais te dá medo?", [
    ["hobbit", "Que o mundo lá fora estrague o meu cantinho."],
    ["homem", "Ser frac{a} no momento em que mais precisarem de mim."],
    ["elfo", "Ver tudo que é bonito desaparecer com o tempo."],
    ["mago", "Errar no conselho e alguém pagar pelo meu erro."],
    ["anao", "Perder o que a minha família levou gerações para construir."],
  ]),
  q("festa", "Numa festa, qual é a sua?", [
    ["hobbit", "Perto da comida, conversando com todo mundo."],
    ["homem", "Brindando e fazendo discurso."],
    ["elfo", "Dançando ou cantando, quando ninguém está prestando atenção."],
    ["mago", "Surpreendendo todo mundo com algo que ninguém esperava."],
    ["anao", "Cantando alto e desafiando alguém a beber mais que eu."],
  ]),
  q("lugar", "Onde você se sente mais em paz?", [
    ["hobbit", "Na minha casa, com tudo do jeito que eu gosto."],
    ["homem", "Num lugar onde eu possa ser útil."],
    ["elfo", "No meio do verde, longe de cidade."],
    ["mago", "Na estrada, sem lugar fixo."],
    ["anao", "Num lugar que eu mesm{a} construí."],
  ]),
  q("arma", "Numa briga de verdade, você confia em…", [
    ["hobbit", "Ser subestimad{a}. Ninguém espera nada de mim."],
    ["homem", "Coragem e vontade de proteger alguém."],
    ["elfo", "Precisão. Um golpe só, no lugar certo."],
    ["mago", "Evitar a briga. Se não der, ela acaba rápido."],
    ["anao", "Força bruta e teimosia."],
  ]),
  q("conflito", "Duas pessoas importantes para você estão brigando. Você…", [
    ["hobbit", "Chamo as duas para comer e torço para a comida resolver."],
    ["homem", "Tomo partido. Não sou de ficar em cima do muro."],
    ["elfo", "Me afasto. Já vi muitas brigas e sei que passam."],
    ["mago", "Falo uma frase que faz as duas pararem e pensarem."],
    ["anao", "Fico do lado de quem é do meu sangue, mesmo errado."],
  ]),
  q("tesouro", "Qual destas coisas você nunca venderia?", [
    ["hobbit", "A casa onde cresci."],
    ["homem", "Algo que meu pai ou minha mãe me deixou."],
    ["elfo", "Uma lembrança de alguém que já se foi."],
    ["mago", "Os meus cadernos de anotações."],
    ["anao", "Algo que eu mesm{a} fiz com as minhas mãos."],
  ]),
];

export const TERRA_MEDIA: TesteDef = {
  id: "terra-media",
  titulo: "Senhor dos Anéis",
  pergunta: "Qual povo da Terra-média seria o seu?",
  descricao: "Hobbit, Elfo, Anão, Homem ou Mago: descubra a que povo você pertenceria se morasse na Terra-média.",
  emoji: "",
  cor: "#c9a227",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: TERRA_MEDIA_CATEGORIAS,
  aviso: "Não tem relação com o espólio de J.R.R. Tolkien, a Middle-earth Enterprises nem a Warner Bros. A Terra-média pertence aos seus donos.",
  montar: (rand) => montarCategorias(TERRA_MEDIA_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, TERRA_MEDIA_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
