/**
 * Teste "De qual distrito você seria?" (universo de Jogos Vorazes). Formato "categorias".
 * Perguntas originais: 12 perguntas × 4 opções. São 12 distritos, então cada pergunta traz 4 deles,
 * combinados de modo que cada distrito apareça 4 vezes no total.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const D = (n: number) => `d${n}`;

const distrito = (n: number, sub: string, emoji: string, color: string, description: string): Categoria => ({
  key: D(n),
  imagem: `/images/testes/vorazes/d${n}.webp`,
  name: `Distrito ${n}`,
  sub,
  emoji,
  color,
  description,
});

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const VORAZES_CATEGORIAS: Categoria[] = [
  distrito(1, "Luxo", "💎", "#c9a227", "Você gosta do que é bonito, raro e bem feito. Tem presença, sabe se apresentar e não tem vergonha de querer brilhar."),
  distrito(2, "Pedreiras e Pacificadores", "🛡️", "#8a8f98", "Você é disciplina e força. Treina, se prepara e leva a sério os compromissos, e quem está do seu lado sabe que pode contar com você."),
  distrito(3, "Tecnologia", "⚙️", "#3a8fd9", "Você resolve com a cabeça. Gosta de entender como as coisas funcionam e encontra soluções engenhosas onde ninguém olhou."),
  distrito(4, "Pesca", "🐟", "#2aa198", "Você tem o charme e a paciência do mar. Lê as situações como quem lê a maré e se adapta com facilidade."),
  distrito(5, "Energia", "⚡", "#e8b520", "Você é pura energia: raciocínio rápido, mil ideias por minuto e um ritmo difícil de acompanhar. Prefere a esperteza à força."),
  distrito(6, "Transporte", "🚆", "#7a5cc9", "Você está sempre em movimento. Conhece os caminhos, gosta de pontualidade e é a pessoa que leva todo mundo aonde precisa."),
  distrito(7, "Madeira", "🌲", "#3f9d4a", "Você é resistência e franqueza. Tem força, fala o que pensa, se sente em casa na natureza e não leva desaforo para casa."),
  distrito(8, "Tecidos", "🧵", "#d0457a", "Você cria com as mãos e com o coração. Com atenção aos detalhes, transforma o simples em algo que ninguém esquece."),
  distrito(9, "Grãos", "🌾", "#d9a24a", "Você é quem garante que nada falte. Com os pés no chão e mãos generosas, valoriza o pão de cada dia e quem ajuda a fazê-lo."),
  distrito(10, "Pecuária", "🐄", "#a0673a", "Você tem paciência para cuidar e firmeza para conduzir. Leal aos seus, se sente em casa no campo aberto."),
  distrito(11, "Agricultura", "🍎", "#c0392b", "Você conhece o valor do trabalho e da comunidade. Canta na colheita, divide o que tem e guarda uma força silenciosa."),
  distrito(12, "Carvão", "⛏️", "#5c5f66", "Você sobrevive ao que vier. Aguenta firme, protege os seus, se vira com o que tem e acende uma faísca quando todo mundo já desistiu."),
];

export const VORAZES_PERGUNTAS: Pergunta[] = [
  q("trabalho", "Que tipo de trabalho combina com você?", [
    ["d1", "Um em que a aparência e o charme abrem portas."],
    ["d10", "Um que exige cuidar de algo vivo, todo dia, sem folga."],
    ["d4", "Um que pede paciência e muitas horas esperando o momento certo."],
    ["d7", "Um pesado, ao ar livre, que termina com a sensação de dever cumprido."],
  ]),
  q("palavra", "Qual palavra resume você?", [
    ["d1", "Elegância."],
    ["d8", "Capricho."],
    ["d2", "Disciplina."],
    ["d7", "Franqueza."],
  ]),
  q("folga", "O que você faz num raro dia de folga?", [
    ["d2", "Treino. Folga demais me deixa mole."],
    ["d11", "Junto os vizinhos e a gente cozinha e canta até tarde."],
    ["d5", "Desmonto alguma coisa em casa só para entender como funciona."],
    ["d8", "Conserto e ajusto roupas que estavam paradas no armário."],
  ]),
  q("estrategia", "Você está numa competição em que só um vence. Qual é a sua estratégia?", [
    ["d2", "Me preparei a vida inteira para isso. Vou para cima."],
    ["d9", "Garanto que nunca falte o básico: comida, água, descanso."],
    ["d7", "Fico na minha, finjo não ser ameaça e surpreendo no fim."],
    ["d12", "Sobreviver primeiro. Vencer é consequência."],
  ]),
  q("habilidade", "Qual destas habilidades você tem?", [
    ["d3", "Resolver um problema técnico que ninguém entende."],
    ["d12", "Me virar com quase nada."],
    ["d6", "Saber o caminho mais rápido de qualquer lugar para qualquer lugar."],
    ["d9", "Planejar para que nada falte daqui a seis meses."],
  ]),
  q("noite", "Uma noite em que você não consegue dormir. No que fica pensando?", [
    ["d5", "Num jeito de fazer as coisas funcionarem melhor."],
    ["d12", "Se as pessoas que eu amo vão ficar bem."],
    ["d6", "Em todos os lugares onde eu ainda quero ir."],
    ["d11", "Em quem está passando necessidade perto de mim."],
  ]),
  q("entrevista", "Você vai dar uma entrevista na TV para milhões de pessoas. Como se sai?", [
    ["d1", "Perfeitamente. Nasci para isso."],
    ["d4", "Bem. Uso o charme e conto uma história que emociona."],
    ["d2", "Firme. Quero que me vejam como ameaça."],
    ["d3", "Mal. Travo de nervoso e explico demais."],
  ]),
  q("rebeliao", "Se todo mundo ao seu redor decidisse se revoltar contra uma injustiça, qual seria a sua parte?", [
    ["d3", "Cortar a comunicação do outro lado."],
    ["d10", "Alimentar e cuidar de quem está na linha de frente."],
    ["d8", "Fazer os símbolos que vão unir todo mundo."],
    ["d5", "Desligar a energia na hora certa."],
  ]),
  q("mochila", "Você só pode levar uma coisa numa viagem longa. O que leva?", [
    ["d5", "Uma lanterna com pilhas extras."],
    ["d8", "Agulha e linha. Dá para consertar quase tudo."],
    ["d6", "Um mapa bem detalhado."],
    ["d7", "Uma ferramenta de cortar. Para lenha e para o que precisar."],
  ]),
  q("patrocinador", "Alguém poderoso quer te ajudar. O que você faria para conquistar essa pessoa?", [
    ["d3", "Mostraria que sou mais inteligente do que pareço."],
    ["d10", "Mostraria que sou confiável e trabalho duro."],
    ["d4", "Usaria o charme e faria ela torcer por mim."],
    ["d9", "Mostraria que sei planejar a longo prazo."],
  ]),
  q("cheiro", "Que lembrança te faz sentir em casa?", [
    ["d9", "Pão quentinho saindo do forno."],
    ["d12", "Uma refeição simples dividida com quem amo depois de um dia difícil."],
    ["d10", "O cheiro do campo bem cedo."],
    ["d11", "Uma música que todo mundo da família sabe cantar."],
  ]),
  q("regras", "O que você pensa das regras?", [
    ["d1", "Regras existem, mas quem tem os contatos certos sempre dá um jeito."],
    ["d4", "Sigo as que fazem sentido e aprendo a contornar as outras."],
    ["d6", "Sigo, mas sinto falta de mais liberdade."],
    ["d11", "Regra injusta se quebra em grupo, nunca por conta própria."],
  ]),
];

export const VORAZES: TesteDef = {
  id: "vorazes",
  titulo: "Jogos Vorazes",
  pergunta: "De qual distrito você seria?",
  descricao: "Do luxo do Distrito 1 às minas do Distrito 12: 12 perguntas para descobrir de onde você viria em Panem.",
  emoji: "🏹",
  cor: "#c0392b",
  formato: "categorias",
  grupo: "universo",
  categorias: VORAZES_CATEGORIAS,
  aviso: "Não tem relação com Suzanne Collins, a Scholastic ou a Lionsgate. Jogos Vorazes pertence aos seus donos.",
  montar: (rand) => montarCategorias(VORAZES_PERGUNTAS, rand),
  calcular: (escolhas) => {
    const { result, second, scores } = calcularCategorias(escolhas, VORAZES_CATEGORIAS.map((c) => c.key));
    return { result, second, scores };
  },
};
