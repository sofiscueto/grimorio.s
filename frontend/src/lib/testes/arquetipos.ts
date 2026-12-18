/**
 * Teste "Qual é o seu arquétipo?", inspirado nos 12 arquétipos de Jung e em outros arquétipos clássicos. Formato "categorias".
 * Perguntas originais sobre o jeito de ser: 24 perguntas × 4 opções.
 * São 16 arquétipos, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const INO = "inocente", COM = "comum", HER = "heroi", CUI = "cuidador", EXP = "explorador", REB = "rebelde";
const AMA = "amante", CRI = "criador", BOB = "bobo", SAB = "sabio", MAG = "mago", GOV = "governante";
const ALQ = "alquimista", GUA = "guardiao", VIS = "visionario", MEN = "mentor";

/** Ilustrações já salvas em public/images/testes/arquetipos/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([INO, COM, HER, CUI, EXP, REB, AMA, CRI, BOB, SAB, MAG, GOV, ALQ, GUA, VIS, MEN]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/arquetipos/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

const arquetipo = (key: string, name: string, sub: string, color: string, description: string): Categoria => ({ key, name, sub, emoji: "", color, description, imagem: imagem(key) });

export const ARQUETIPOS_CATEGORIAS: Categoria[] = [
  arquetipo(INO, "Inocente", "A fé no lado bom da vida", "#f0c8d8", "Você acredita no lado bom das pessoas e da vida. Otimista e sincer{a}, busca a felicidade nas coisas simples e tem uma esperança que acalma todo mundo à sua volta."),
  arquetipo(COM, "Pessoa Comum", "O amigo de todo mundo", "#8a9a6a", "Você é pé no chão, simples e [acolhedora|acolhedor|acolhedore], do jeito mais bonito. Quer pertencer, trata todo mundo de igual para igual e faz qualquer pessoa se sentir em casa."),
  arquetipo(HER, "Herói", "A coragem de enfrentar o desafio", "#c0392b", "Você é coragem e determinação. Gosta de provar o próprio valor, enfrenta os desafios de frente e não descansa até proteger quem precisa."),
  arquetipo(CUI, "Cuidador", "O coração que acolhe", "#3fa86a", "Você vive para cuidar. Generos{a} e atent{a}, percebe do que os outros precisam e faz de tudo para que ninguém se sinta sozinho."),
  arquetipo(EXP, "Explorador", "A estrada sem fim", "#d9581f", "Você é liberdade e descoberta. Precisa de horizontes novos, odeia se sentir [presa|preso|prese] e encontra quem você é em cada viagem e aventura."),
  arquetipo(REB, "Rebelde", "A coragem de quebrar as regras", "#3d3d4a", "Você questiona tudo. Independente e [provocadora|provocador|provocadore], não aceita o que é injusto só porque sempre foi assim, e quer mudar o mundo do seu jeito."),
  arquetipo(AMA, "Amante", "Paixão por tudo que é belo", "#d4689a", "Você vive com intensidade. Apaixonad{a} por pessoas, por beleza e por momentos especiais, faz cada relação ser profunda e cada dia ter um pouco de encanto."),
  arquetipo(CRI, "Criador", "A imaginação que vira realidade", "#7a5cc8", "Você precisa criar. Imaginativ{a} e original, transforma ideias em coisas reais e se sente viv{a} de verdade quando está fazendo algo com as próprias mãos."),
  arquetipo(BOB, "Bobo da Corte", "A alegria que alivia tudo", "#e0a526", "Você é leveza e bom humor. Vive o presente, faz todo mundo rir e sabe que uma boa risada é capaz de resolver muita coisa."),
  arquetipo(SAB, "Sábio", "A busca pela verdade", "#2f6fc0", "Você quer entender o mundo. Curios{a} e reflexiv{a}, pensa antes de falar, estuda tudo e é a pessoa de quem todo mundo quer ouvir um conselho."),
  arquetipo(MAG, "Mago", "Transformar o impossível", "#5a3fa0", "Você acredita em transformação. Visionári{a} e intuitiv{a}, enxerga possibilidades onde ninguém vê e faz as coisas acontecerem como se fosse mágica."),
  arquetipo(GOV, "Governante", "Ordem, poder e responsabilidade", "#c9a227", "Você nasceu para organizar e liderar. Responsável e firme, gosta de ter tudo sob controle e cria estabilidade para quem está ao seu redor."),
  arquetipo(ALQ, "Alquimista", "Transformar o comum em ouro", "#e0b040", "Você transforma tudo o que toca. Curios{a} e experimental, mistura ideias, testa caminhos novos e encontra valor onde ninguém mais estava procurando."),
  arquetipo(GUA, "Guardião", "A chama que nunca se apaga", "#d9b878", "Você é constância e proteção. Mantém viva a chama do que importa, cuida das tradições e das pessoas e é o porto seguro que nunca falha."),
  arquetipo(VIS, "Visionário", "Os olhos no futuro", "#6a7ad0", "Você enxerga longe. Imagina o futuro antes de todo mundo, sonha com mundos possíveis e não descansa enquanto não vê as suas ideias saírem do papel."),
  arquetipo(MEN, "Mentor", "A luz que guia os outros", "#a07040", "Você ilumina o caminho dos outros. Paciente e generos{a} com o que sabe, ensina, orienta e se realiza vendo crescer quem você ajudou."),
];

export const ARQUETIPOS_PERGUNTAS: Pergunta[] = [
  q("grupo", "Num grupo novo, como você costuma se encaixar?", [
    ["comum", "Faço amizade fácil. Sou gente como a gente."],
    ["mago", "Observo e, quando falo, mudo o rumo da conversa."],
    ["cuidador", "Percebo quem está sem graça e puxo para perto."],
    ["criador", "Proponho alguma coisa para a gente fazer junto."],
  ]),
  q("legado", "Daqui a cem anos, como você quer que falem de você?", [
    ["heroi", "Como alguém que não fugiu da luta."],
    ["sabio", "Como alguém que ajudou os outros a entenderem as coisas."],
    ["criador", "Por algo que eu fiz e que continua existindo."],
    ["bobo", "Como alguém que deixou a vida mais leve."],
  ]),
  q("dia", "Como seria um dia perfeito?", [
    ["inocente", "Simples: sol, gente querida e nenhuma notícia ruim."],
    ["amante", "Cheio de sensações: comida boa, música, alguém especial."],
    ["explorador", "Num lugar onde eu nunca estive."],
    ["rebelde", "Fazendo exatamente o que me disseram para não fazer."],
  ]),
  q("festa", "A festa está meio parada. Você…", [
    ["comum", "Converso com todo mundo, sem frescura."],
    ["bobo", "Começo a brincadeira que anima a festa."],
    ["heroi", "Resolvo o problema que apareceu, seja ele qual for."],
    ["amante", "Encontro alguém interessante e esqueço do resto."],
  ]),
  q("problema", "Um problema grande aparece. Qual é a sua primeira reação?", [
    ["heroi", "Encaro de frente. É para isso que eu estou aqui."],
    ["governante", "Organizo as pessoas e distribuo as tarefas."],
    ["bobo", "Faço uma piada para aliviar, depois resolvo."],
    ["sabio", "Paro para entender a causa antes de agir."],
  ]),
  q("frase", "Qual destas frases parece saída da sua boca?", [
    ["cuidador", "Já comeu? Precisa de alguma coisa?"],
    ["governante", "Deixa que eu resolvo."],
    ["bobo", "A vida é curta demais para ser séria."],
    ["mago", "Tudo pode mudar, se a gente souber como."],
  ]),
  q("defeito", "Em que você mais tropeça?", [
    ["inocente", "Ignoro problemas, achando que vão se resolver sozinhos."],
    ["governante", "Quero controlar tudo."],
    ["cuidador", "Esqueço de mim cuidando dos outros."],
    ["amante", "Me perco nas pessoas."],
  ]),
  q("casa", "Que tipo de casa é a sua?", [
    ["inocente", "Clara, limpa e aconchegante."],
    ["mago", "Cheia de objetos com significado."],
    ["comum", "Prática, confortável e sem ostentação."],
    ["rebelde", "Do meu jeito, por mais estranho que pareça."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    ["comum", "Ficar de fora, não pertencer."],
    ["sabio", "Ser enganad{a} ou viver na ignorância."],
    ["heroi", "Ser frac{a} quando precisarem de mim."],
    ["criador", "Fazer algo medíocre."],
  ]),
  q("motiva", "O que te motiva?", [
    ["heroi", "Provar o meu valor."],
    ["criador", "Ver uma ideia virar realidade."],
    ["explorador", "Descobrir o que tem depois da próxima curva."],
    ["rebelde", "Mudar o que está errado."],
  ]),
  q("ferias", "Como você passa as férias?", [
    ["explorador", "Mochila nas costas, sem roteiro."],
    ["mago", "Num lugar que me transforme de alguma forma."],
    ["rebelde", "Em algum lugar fora do comum."],
    ["bobo", "Onde tiver diversão e gente animada."],
  ]),
  q("regras", "Alguém te entrega uma lista de regras. O que passa pela sua cabeça?", [
    ["cuidador", "Sigo, se protegem as pessoas."],
    ["mago", "São só uma forma de ver o mundo. Existem outras."],
    ["explorador", "Me sufocam."],
    ["rebelde", "Foram feitas para serem quebradas."],
  ]),
  q("presente", "Qual presente você daria?", [
    ["amante", "Algo bonito, com perfume, com carinho."],
    ["governante", "Algo de qualidade, caro e útil."],
    ["criador", "Algo que eu mesm{a} fiz."],
    ["mago", "Uma experiência que mude a pessoa."],
  ]),
  q("sonho", "No fundo, o que você mais quer da vida?", [
    ["inocente", "Ser feliz, só isso."],
    ["governante", "Construir algo que dure e que eu possa comandar."],
    ["criador", "Criar algo que ninguém criou ainda."],
    ["sabio", "Entender como o mundo funciona."],
  ]),
  q("conselho", "Um amigo está em dúvida. O que você diz primeiro?", [
    ["inocente", "Vai dar tudo certo, confia."],
    ["sabio", "Pensa bem antes de decidir."],
    ["comum", "Seja você mesm{a}, sem pose."],
    ["bobo", "Ri disso, vai."],
  ]),
  q("trabalho", "Como você é no trabalho?", [
    ["cuidador", "Ajudo todo mundo e acabo sobrecarregad{a}."],
    ["governante", "Assumo a liderança naturalmente."],
    ["explorador", "Preciso de liberdade, ou eu vou embora."],
    ["amante", "Preciso amar o que faço."],
  ]),
  q("filme", "Qual tipo de história você prefere?", [
    ["heroi", "Alguém que vence contra todas as chances."],
    ["rebelde", "Alguém que derruba o sistema."],
    ["cuidador", "Alguém que salva o outro com amor."],
    ["explorador", "Uma jornada a um lugar desconhecido."],
  ]),
  q("elogio", "O que as pessoas te dizem depois de uma boa conversa?", [
    ["inocente", "Você é tão pur{a} de coração."],
    ["sabio", "Você sempre sabe o que dizer."],
    ["comum", "Você é gente boa demais."],
    ["amante", "Você é apaixonante."],
  ]),
  q("descoberta", "Você descobre algo novo e incrível. O que faz?", [
    [ALQ, "Testo em mil combinações para ver no que dá."],
    [GUA, "Guardo com cuidado para não se perder."],
    [VIS, "Imagino como isso vai mudar o futuro."],
    [MEN, "Corro para ensinar para alguém."],
  ]),
  q("noite", "Uma noite tranquila em casa. O que você faz?", [
    [ALQ, "Invento uma receita nova na cozinha."],
    [GUA, "Acendo uma vela e deixo tudo em ordem."],
    [VIS, "Fico olhando as estrelas e planejando o amanhã."],
    [MEN, "Ajudo alguém com uma dúvida por mensagem."],
  ]),
  q("papel", "Num projeto em grupo, qual é o seu papel?", [
    [ALQ, "Transformar uma ideia comum em algo especial."],
    [GUA, "Garantir que nada importante se perca no caminho."],
    [VIS, "Definir aonde o grupo quer chegar."],
    [MEN, "Ajudar cada um a dar o seu melhor."],
  ]),
  q("ilha", "Que objeto você levaria para uma ilha deserta?", [
    [ALQ, "Um kit de experimentos improvisado."],
    [GUA, "Uma lamparina que nunca apaga."],
    [VIS, "Uma luneta."],
    [MEN, "Uma pilha de livros para ensinar quem aparecer."],
  ]),
  q("orgulho", "Do que você mais se orgulharia?", [
    [ALQ, "De ter transformado algo sem valor em algo precioso."],
    [GUA, "De ter protegido o que importa por anos."],
    [VIS, "De ter previsto o que ninguém via."],
    [MEN, "De ver alguém que eu ajudei me superar."],
  ]),
  q("conversa", "Qual conversa te prende por horas?", [
    [ALQ, "Sobre como as coisas são feitas e como poderiam ser diferentes."],
    [GUA, "Sobre família, memórias e tradições."],
    [VIS, "Sobre o futuro e tudo que ainda vai existir."],
    [MEN, "Sobre o que cada pessoa pode se tornar."],
  ]),
];

export const ARQUETIPOS: TesteDef = {
  id: "arquetipos",
  titulo: "Arquétipos de Jung",
  pergunta: "Qual é o seu arquétipo?",
  descricao: "Inocente, Pessoa Comum, Herói, Cuidador, Explorador, Rebelde, Amante, Criador, Bobo da Corte, Sábio, Mago, Governante, Alquimista, Guardião, Visionário ou Mentor: descubra qual dos 16 arquétipos conta a sua história.",
  emoji: "",
  cor: "#8a6cb0",
  formato: "categorias",
  grupo: "personalidade",
  usaGenero: true,
  categorias: ARQUETIPOS_CATEGORIAS,
  aviso: "Não é um teste oficial nem psicológico; é uma versão feita para brincar, inspirada nos 12 arquétipos ligados a Carl Jung.",
  montar: (rand) => montarCategorias(ARQUETIPOS_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, ARQUETIPOS_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
