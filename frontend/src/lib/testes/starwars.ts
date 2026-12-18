/**
 * Teste "Quem você seria em Star Wars?" Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa ter visto os filmes): 24 perguntas × 4 opções.
 * São 16 personagens em dois grupos de 8; as combinações de cada pergunta foram montadas para que cada um
 * apareça exatamente 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { montarCategorias, type Pergunta, type TesteDef } from "./comum";
import { calcularSimples, fabricaResultado, perguntaSimples as q } from "./simples";

const LUK = "luke", LEI = "leia", HAN = "han", CHE = "chewbacca", YOD = "yoda", VAD = "vader", REY = "rey", GRO = "grogu";
const OBI = "obiwan", PAD = "padme", AHS = "ahsoka", KYL = "kylo", FIN = "finn", DIN = "din", LAN = "lando", PAL = "palpatine";

/** Ilustrações já salvas em public/images/testes/starwars/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const TODOS = ["luke", "leia", "han", "chewbacca", "yoda", "vader", "rey", "grogu", "obiwan", "padme", "ahsoka", "kylo", "finn", "din", "lando", "palpatine"];
const IMAGENS = new Set<string>(TODOS);
const PERSONAGENS = new Set<string>(TODOS);
const p = fabricaResultado("starwars", IMAGENS, PERSONAGENS);

export const STARWARS_CATEGORIAS = [
  p(LUK, "Luke Skywalker", "O sonhador que virou herói", "#e0c060", "Você é o Luke: idealista, esperançoso e com a sensação de que nasceu para algo maior. Acredita no bem das pessoas, até de quem todo mundo já desistiu, e essa fé muda o destino de muita gente."),
  p(LEI, "Leia Organa", "Líder da resistência", "#e0e0e8", "Você é a Leia: líder nata, corajos{a} e com a resposta mais afiada da sala. Não espera ninguém te salvar, organiza todo mundo e luta pelo que acredita sem perder a ternura (nem o sarcasmo)."),
  p(HAN, "Han Solo", "O malandro de coração mole", "#8a5a3a", "Você é o Han Solo: autoconfiante, piadista e meio cínico, mas que sempre volta quando os amigos precisam. Improvisa, confia no instinto e nunca quer saber das chances."),
  p(CHE, "Chewbacca", "Leal até o último urro", "#8a6a4a", "Você é o Chewbacca: leal, forte e protetor. Fala pouco (ou do seu jeito), mas está sempre do lado de quem ama, consertando a nave e segurando a barra."),
  p(YOD, "Yoda", "Sabedoria em pequeno tamanho", "#6a9a4a", "Você é o Yoda: sábi{a}, paciente e um pouco enigmátic{a}. Pensa antes de falar, ensina com calma e sabe que tamanho não importa. As pessoas te procuram quando precisam de um norte."),
  p(VAD, "Darth Vader", "Poder e redenção", "#1a1a1a", "Você é o Darth Vader: intens{a}, poderos{a} e com um lado sombrio que assusta, mas que esconde um amor enorme por quem é seu. A sua história mostra que nunca é tarde para voltar."),
  p(REY, "Rey", "A sobrevivente que encontrou o seu lugar", "#c0a070", "Você é a Rey: autossuficiente, determinad{a} e acostumad{a} a se virar [sozinha|sozinho|sozinhe]. Busca o seu lugar no mundo e descobre que família é quem você escolhe."),
  p(GRO, "Grogu", "Fofura com poder escondido", "#8ab07a", "Você é o Grogu: curios{a}, travess{a} e impossível de não amar. Come tudo, mexe em tudo e, quando ninguém espera, mostra um poder enorme escondido nessa carinha."),
  p(OBI, "Obi-Wan Kenobi", "O mestre sereno", "#c0a080", "Você é o Obi-Wan: sábi{a}, disciplinad{a} e com uma ironia elegante. Mantém a calma quando tudo pega fogo, ensina com paciência e protege quem ama, mesmo de longe."),
  p(PAD, "Padmé Amidala", "Rainha da diplomacia", "#a04a6a", "Você é a Padmé: idealista, elegante e corajos{a}. Acredita no diálogo, luta por justiça e faz discursos que mudam salas inteiras, sem abrir mão do próprio coração."),
  p(AHS, "Ahsoka Tano", "Fiel à própria bússola", "#d9701f", "Você é a Ahsoka: independente, ágil e fiel ao que é certo, mesmo que isso signifique deixar as regras para trás. Segue o seu próprio caminho e não esquece quem você ama."),
  p(KYL, "Kylo Ren", "Dividido entre dois lados", "#5a1a2a", "Você é o Kylo Ren: intens{a}, emotiv{a} e em conflito com você mesm{a}. Sente tudo em volume máximo e ainda está descobrindo de que lado quer ficar. Há muita luz aí dentro."),
  p(FIN, "Finn", "Coragem de mudar de lado", "#d0582b", "Você é o Finn: bom coração, leal e com uma coragem que surpreende até você. Fugiu do que era errado e nunca deixa um amigo para trás."),
  p(DIN, "Din Djarin", "O Mandaloriano", "#8a9aa8", "Você é o Din Djarin, o Mandaloriano: reservad{a}, honrad{a} e guiad{a} por um código. Fala pouco, protege muito e, quando adota alguém, é para a vida inteira."),
  p(LAN, "Lando Calrissian", "Charme e negócios", "#3a6ac0", "Você é o Lando: charmos{a}, estilos{a} e ótim{a} de lábia. Fecha qualquer acordo, tem a melhor capa da galáxia e, no fim, escolhe o lado certo."),
  p(PAL, "Palpatine", "O estrategista das sombras", "#4a2a5a", "Você é o Palpatine (versão brincadeira): estrategista, paciente e sempre três passos à frente. Ama um plano bem feito. Só use esse talento para o bem, combinado?"),
];

/** Dois grupos de 8: cada pergunta usa personagens de um grupo só; cada personagem aparece 6 vezes. */
export const STARWARS_PERGUNTAS: Pergunta[] = [
  q("resgate", "Um plano de resgate. Qual é o seu papel?", [
    [LUK, "Me ofereço para ir, mesmo sem experiência."],
    [LEI, "Assumo o comando quando o plano dá errado."],
    [HAN, "Piloto a fuga, do meu jeito."],
    [CHE, "Carrego quem estiver ferido."],
  ]),
  q("conflito", "Num conflito, você…", [
    [OBI, "Tento a diplomacia, com uma ironia elegante."],
    [PAD, "Defendo o diálogo até o fim."],
    [AHS, "Sigo a minha bússola, mesmo contra as regras."],
    [KYL, "Me deixo levar pela raiva."],
  ]),
  q("define", "O que te define?", [
    [YOD, "Paciência."],
    [VAD, "Poder."],
    [REY, "Saber me virar [sozinha|sozinho|sozinhe]."],
    [GRO, "Curiosidade (e fome)."],
  ]),
  q("jeito", "Qual é o seu jeito?", [
    [FIN, "Coração na mão e coragem que surpreende."],
    [DIN, "Poucas palavras, muita honra."],
    [LAN, "Charme e estilo."],
    [PAL, "Paciência e estratégia."],
  ]),
  q("decisao", "Como você toma uma decisão difícil?", [
    [LUK, "Sigo o coração e acredito no melhor."],
    [HAN, "Confio no instinto e improviso."],
    [YOD, "Medito: a resposta vem."],
    [REY, "Faço o que precisa ser feito, sem esperar ajuda."],
  ]),
  q("lugar", "O seu lugar ideal:", [
    [OBI, "Uma casinha tranquila no deserto."],
    [AHS, "Viajando [sozinha|sozinho|sozinhe] pelo mundo."],
    [FIN, "Onde estiverem os meus amigos."],
    [LAN, "Uma cidade elegante nas nuvens."],
  ]),
  q("amizade", "Como você é na amizade?", [
    [LEI, "Dou bronca e salvo, nessa ordem."],
    [CHE, "Fico do lado, sempre, sem precisar falar."],
    [VAD, "Exijo lealdade total."],
    [GRO, "Faço todo mundo derreter de fofura."],
  ]),
  q("move", "O que te move?", [
    [PAD, "Justiça."],
    [KYL, "Provar quem eu sou."],
    [DIN, "O meu código."],
    [PAL, "Poder."],
  ]),
  q("medo", "O que poderia te levar para o lado sombrio?", [
    [LUK, "Ficar [presa|preso|prese] numa vida pequena."],
    [LEI, "Não conseguir defender quem depende de mim."],
    [YOD, "Ver alguém que eu ensinei se perder."],
    [VAD, "Perder quem eu amo."],
  ]),
  q("cuida", "Alguém que você ama está em perigo. O que você faz?", [
    [OBI, "Ensino e protejo, mesmo de longe."],
    [PAD, "Luto por um mundo melhor para eles."],
    [FIN, "Volto para buscar, sempre."],
    [DIN, "Protejo com a minha vida."],
  ]),
  q("folga", "Um dia de folga na galáxia:", [
    [HAN, "Arriscar umas fichas numa cantina."],
    [CHE, "Consertar a nave com o melhor amigo."],
    [REY, "Explorar destroços atrás de peças."],
    [GRO, "Comer tudo o que aparecer pela frente."],
  ]),
  q("fraco", "O seu ponto fraco:", [
    [AHS, "Não aceito ordens injustas."],
    [KYL, "Viver dividid{a} entre dois lados."],
    [LAN, "Não resistir a um bom negócio."],
    [PAL, "Querer controlar tudo."],
  ]),
  q("valoriza", "O que você mais valoriza?", [
    [LUK, "Esperança."],
    [CHE, "Lealdade."],
    [YOD, "Sabedoria."],
    [GRO, "Colo."],
  ]),
  q("frase-b", "O que você diria antes de uma grande batalha?", [
    [OBI, "\"Calma: a pressa nunca ajudou ninguém.\""],
    [KYL, "\"Deixe o passado morrer.\""],
    [FIN, "\"Eu não vou deixar ninguém para trás.\""],
    [PAL, "\"Tudo está acontecendo como eu previ.\""],
  ]),
  q("discussao", "Alguém te desafia para um debate. Você…", [
    [LEI, "Tenho a resposta mais afiada da sala."],
    [HAN, "Faço piada e saio por cima."],
    [VAD, "Encerro com um silêncio que assusta."],
    [REY, "Não recuo nem um passo."],
  ]),
  q("estilo", "O seu estilo:", [
    [PAD, "Roupas elegantes e penteados elaborados."],
    [AHS, "Prático, para me mexer rápido."],
    [DIN, "Discreto: ninguém vê o meu rosto."],
    [LAN, "Uma capa esvoaçante, claro."],
  ]),
  q("forca", "Se você tivesse um poder misterioso, usaria para…", [
    [LUK, "Salvar quem todo mundo já deu como perdido."],
    [LEI, "Guiar o meu povo."],
    [REY, "Descobrir quem eu sou."],
    [GRO, "Puxar o biscoito do outro lado da mesa."],
  ]),
  q("reuniao", "Numa reunião importante…", [
    [OBI, "Mantenho a calma e uma tirada na manga."],
    [PAD, "Faço o discurso que muda tudo."],
    [LAN, "Negocio e saio com o melhor acordo."],
    [PAL, "Já sei como termina antes de começar."],
  ]),
  q("defeito", "O seu defeito:", [
    [HAN, "Me acho demais."],
    [CHE, "Fico bravo quando perco no jogo."],
    [YOD, "Falo de um jeito que ninguém entende."],
    [VAD, "Quero controlar tudo e todos."],
  ]),
  q("caminho", "Qual é o seu caminho?", [
    [AHS, "O meu, sem mestre."],
    [KYL, "Ainda estou decidindo de que lado fico."],
    [FIN, "O certo, mesmo sem saber por onde começar."],
    [DIN, "Um código que eu sigo à risca."],
  ]),
  q("frase-a", "Qual frase é a sua?", [
    [LUK, "\"Eu sei que ainda existe bem em você.\""],
    [HAN, "\"Nunca me diga as chances.\""],
    [VAD, "\"Junte-se a mim.\""],
    [GRO, "(Só um olhar fofo.)"],
  ]),
  q("ensina", "Como você é com quem está aprendendo?", [
    [OBI, "Mentor paciente."],
    [AHS, "Mostro, mas deixo cada um achar o seu jeito."],
    [DIN, "Ensino pelo exemplo, em silêncio."],
    [PAL, "Aproveito para moldar a pessoa aos meus planos."],
  ]),
  q("ajuda", "Como você ajuda os outros?", [
    [LEI, "Organizando a resistência."],
    [CHE, "Com força e proteção."],
    [YOD, "Com um conselho que muda tudo."],
    [REY, "Mostrando que dá para vir do nada e ir longe."],
  ]),
  q("amor", "Como você fica quando se apaixona?", [
    [PAD, "Apaixonad{a} e leal, mesmo em segredo."],
    [KYL, "Intens{a} e complicad{a}."],
    [FIN, "Atrapalhad{a} e sincer{a}."],
    [LAN, "[Galanteadora|Galanteador|Galanteadore]."],
  ]),
];

export const STARWARS: TesteDef = {
  id: "starwars",
  titulo: "Star Wars",
  pergunta: "Quem você seria em Star Wars?",
  descricao: "Luke, Leia, Han, Yoda, Vader, Ahsoka, o Mandaloriano, Grogu e mais oito: descubra quem você seria numa galáxia muito, muito distante.",
  emoji: "",
  cor: "#e0c040",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: STARWARS_CATEGORIAS,
  aviso: "Não tem relação com a Lucasfilm nem com a Disney. Star Wars e os personagens pertencem aos seus donos.",
  montar: (rand) => montarCategorias(STARWARS_PERGUNTAS, rand),
  calcular: calcularSimples(STARWARS_CATEGORIAS.map((c) => c.key)),
};
