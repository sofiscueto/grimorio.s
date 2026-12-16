/**
 * Teste "Qual é a sua maior necessidade emocional?" Formato "categorias".
 * Perguntas originais: 12 perguntas × 4 opções, cada necessidade aparece 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { montarCategorias, type Pergunta, type TesteDef } from "./comum";
import { calcularSimples, fabricaResultado, perguntaSimples as q } from "./simples";

const SEG = "seguranca", REC = "reconhecimento", LIB = "liberdade", CON = "conexao";
const PRO = "proposito", DIV = "diversao", AFE = "afeto", AUT = "autonomia";

/** Ilustrações já salvas em public/images/testes/necessidades/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["seguranca", "reconhecimento", "liberdade", "conexao", "proposito", "diversao", "afeto", "autonomia"]);
const necessidade = fabricaResultado("necessidades", IMAGENS);

export const NECESSIDADES_CATEGORIAS = [
  necessidade(SEG, "Segurança", "Chão firme debaixo dos pés", "#2f6fc0", "A sua maior necessidade é segurança: saber que as coisas estão no lugar, que as pessoas vão ficar e que amanhã não vai virar tudo de cabeça para baixo. Rotina, promessas cumpridas e estabilidade te fazem florescer. Pedir isso é legítimo, não é exagero."),
  necessidade(REC, "Reconhecimento", "Ser [vista|visto|viste] pelo que faz", "#c9a227", "A sua maior necessidade é reconhecimento: sentir que o seu esforço foi notado e que você faz diferença. Um elogio sincero te recarrega por dias. Você também é ótim{a} em reconhecer os outros, e merece ouvir de volta o quanto é incrível."),
  necessidade(LIB, "Liberdade", "Espaço para ir e vir", "#3aa8c8", "A sua maior necessidade é liberdade: espaço para mudar de ideia, de caminho, de cidade. Você murcha quando se sente [presa|preso|prese] e se ilumina quando pode experimentar. As melhores relações para você são as que deixam a porta aberta."),
  necessidade(CON, "Conexão", "Pertencer a algum lugar", "#3fa86a", "A sua maior necessidade é conexão: sentir que faz parte, que tem o seu grupo e que alguém te entende sem precisar explicar. Você cria laços fundos e duradouros. Cuidar dessas pontes é cuidar de você."),
  necessidade(PRO, "Propósito", "Fazer sentido", "#7a5cc8", "A sua maior necessidade é propósito: saber por que está fazendo o que faz. Tarefa sem sentido te esvazia; uma causa te dá energia infinita. Lembre que descansar também faz parte da missão."),
  necessidade(DIV, "Diversão", "A vida precisa ter graça", "#e0a526", "A sua maior necessidade é diversão: rir, brincar, inventar moda e fugir do tédio. Pode parecer leve, mas é o que mantém o seu coração saudável, e você espalha isso para todo mundo em volta. Não deixe a rotina roubar o seu brilho."),
  necessidade(AFE, "Afeto", "Carinho todos os dias", "#e0708a", "A sua maior necessidade é afeto: abraço, colo, palavras doces e gestos pequenos que dizem \"eu gosto de você\". Você dá isso de sobra e floresce quando recebe também. Pedir carinho não é carência, é saber do que precisa."),
  necessidade(AUT, "Autonomia", "Eu decido por mim", "#5a7a5a", "A sua maior necessidade é autonomia: escolher do seu jeito, no seu tempo, sem ninguém decidindo por você. Você é capaz e sabe disso. Quem te respeita entende que confiar nas suas escolhas é a melhor forma de te amar."),
];

/** Combinações de cada pergunta montadas para que cada necessidade apareça exatamente 6 vezes. */
export const NECESSIDADES_PERGUNTAS: Pergunta[] = [
  q("feliz", "O que te faria mais feliz agora?", [
    [SEG, "Saber que as contas do ano estão garantidas."],
    [REC, "Ter o meu esforço notado por alguém que admiro."],
    [LIB, "Uma passagem só de ida, sem roteiro."],
    [CON, "Uma noite de conversa com quem me entende."],
  ]),
  q("dia", "Qual seria o dia perfeito?", [
    [PRO, "Um dia em que fiz diferença na vida de alguém."],
    [DIV, "Um dia cheio de risada e de coisas bobas."],
    [AFE, "Um dia de colo, carinho e abraço."],
    [AUT, "Um dia em que eu decido tudo, do começo ao fim."],
  ]),
  q("relacao", "Numa relação, o mais importante é…", [
    [SEG, "Estabilidade: saber que não vai acabar do nada."],
    [LIB, "Espaço para cada um viver a sua vida."],
    [PRO, "Crescer junto em direção a alguma coisa."],
    [AFE, "Carinho todo dia, nos gestos pequenos."],
  ]),
  q("trabalho", "No trabalho ou na escola, o que te motiva?", [
    [REC, "Ser reconhecid{a} pelo que eu faço."],
    [CON, "Uma equipe que é quase uma família."],
    [DIV, "Um ambiente leve, onde dá para rir."],
    [AUT, "Poder fazer do meu jeito."],
  ]),
  q("serio", "O que mais te tira do sério?", [
    [SEG, "Mudanças sem aviso."],
    [REC, "Ser ignorad{a}."],
    [PRO, "Fazer algo que não faz sentido."],
    [DIV, "Tédio."],
  ]),
  q("amigo", "O que você mais valoriza num amigo?", [
    [LIB, "Não me prender."],
    [CON, "Me entender sem eu precisar explicar."],
    [AFE, "Ser carinhoso comigo."],
    [AUT, "Respeitar as minhas decisões."],
  ]),
  q("mal", "Quando você está mal, o que ajuda?", [
    [SEG, "Saber que tem alguém fixo do meu lado."],
    [CON, "Sentir que pertenço a algum lugar."],
    [PRO, "Lembrar por que estou fazendo tudo isso."],
    [AUT, "Retomar o controle de alguma coisa, nem que seja arrumar o quarto."],
  ]),
  q("presente", "Um presente que te toca de verdade:", [
    [REC, "Um elogio sincero, por escrito."],
    [LIB, "Uma viagem surpresa."],
    [DIV, "Ingressos para um show."],
    [AFE, "Um abraço demorado e uma carta."],
  ]),
  q("medo", "Qual destes medos é mais seu?", [
    [SEG, "Perder o chão."],
    [REC, "Ser invisível."],
    [AFE, "Não ser amad{a}."],
    [AUT, "Depender dos outros."],
  ]),
  q("fim-de-semana", "Que fim de semana te recarrega?", [
    [LIB, "Pegar a estrada sem destino."],
    [CON, "Encontrar a família ou os amigos de sempre."],
    [PRO, "Trabalhar num projeto que me importa."],
    [DIV, "Festa, jogo, parque: diversão sem culpa."],
  ]),
  q("casa", "Que tipo de casa você quer?", [
    [SEG, "Uma casa própria, segura, para sempre."],
    [LIB, "Uma que dê para trancar e ir embora quando eu quiser."],
    [DIV, "Uma com videogame, piscina e amigos sempre."],
    [AUT, "Uma em que cada canto foi escolhido por mim."],
  ]),
  q("ouvir", "O que você queria ouvir mais vezes?", [
    [REC, "\"Você mandou muito bem.\""],
    [CON, "\"Você faz parte disso aqui.\""],
    [PRO, "\"O que você faz importa.\""],
    [AFE, "\"Eu te amo.\""],
  ]),
];

export const NECESSIDADES: TesteDef = {
  id: "necessidades",
  titulo: "Necessidades emocionais",
  pergunta: "Qual é a sua maior necessidade emocional?",
  descricao: "Segurança, reconhecimento, liberdade, conexão, propósito, diversão, afeto ou autonomia: descubra o que mais enche o seu coração.",
  emoji: "",
  cor: "#e08a5a",
  formato: "categorias",
  grupo: "emocoes",
  usaGenero: true,
  categorias: NECESSIDADES_CATEGORIAS,
  aviso: "Teste só para diversão, não é diagnóstico. Os textos foram escritos para o site.",
  montar: (rand) => montarCategorias(NECESSIDADES_PERGUNTAS, rand),
  calcular: calcularSimples(NECESSIDADES_CATEGORIAS.map((c) => c.key)),
};
