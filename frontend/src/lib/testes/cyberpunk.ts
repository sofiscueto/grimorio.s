/**
 * Teste "Quem você seria em Cyberpunk?". Formato "categorias", equilibrado (ver equilibrado.ts).
 * 23 personagens, do jogo Cyberpunk 2077 e do anime Cyberpunk: Edgerunners (1ª e 2ª temporadas); perguntas sobre o jeito de quem responde. Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import type { Categoria, TesteDef } from "./comum";
import { calcularEq, montarEq, perguntaEq } from "./equilibrado";

/** Medalhões em public/images/testes/cyberpunk/<key>.webp. Ao salvar um novo, acrescente aqui. */
const IMAGENS = new Set<string>(["adam-smasher", "alt", "d", "david", "dorio", "falco", "jackie", "johnny", "judy", "kerry", "kiwi", "lucy", "maine", "panam", "pilar", "rebecca", "river", "rogue", "roman", "takemura", "talia", "v", "weak"]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/cyberpunk/${key}.webp` : undefined);
const c = (key: string, name: string, sub: string, color: string, description: string): Categoria => ({ key, name, sub, emoji: "", color, description, imagem: imagem(key) });

export const CYBERPUNK_CATEGORIAS: Categoria[] = [
  c("v", "V", "Faz o próprio caminho", "#f0e030", "Você se adapta a tudo e escolhe o próprio rumo. Mercenári{a} de muitos talentos, decide o que vale a pena no fim do dia."),
  c("johnny", "Johnny Silverhand", "Rebelde de guitarra", "#c0302a", "Você é contra quem manda e não tem medo de dizer. Intens{a}, impulsiv{a} e carismátic{a}, vive tudo no volume máximo."),
  c("judy", "Judy", "Idealista e sensível", "#3ab0c0", "Você é técnic{a}, criativ{a} e se importa com quem não tem voz. Quer proteger os lugares e as pessoas que ama."),
  c("panam", "Panam", "Coração nômade", "#c07a3a", "Você é esquentad{a}, leal e livre. Prefere a estrada à cidade e defende a família escolhida com tudo."),
  c("river", "River", "Justiça e família", "#3a6fb0", "Você é honest{a}, just{a} e protege quem ama. Acredita em fazer o certo, mesmo quando é difícil."),
  c("kerry", "Kerry", "Estrela em busca de si", "#d0509a", "Você é criativ{a}, dramátic{a} e cheio de talento. Às vezes se perde, mas sempre volta para a música e para quem é de verdade."),
  c("jackie", "Jackie", "O amigo que todo mundo quer", "#d0802a", "Você é alegre, generos{a} e sonha grande. Leal até o fim, transforma qualquer parceria numa família."),
  c("takemura", "Takemura", "Honra e disciplina", "#5a5a6a", "Você segue um código e cumpre a palavra. Disciplinad{a} e reservad{a}, é alguém com quem dá para contar."),
  c("rogue", "Rogue", "Rainha dos negócios", "#b03a5a", "Você é pragmátic{a}, espert{a} e sempre sabe quem deve o quê. Negocia como ninguém e não perde tempo com sentimentalismo."),
  c("alt", "Alt", "Mente além do corpo", "#7a3ad0", "Você é genial, distante e pensa num nível que poucos alcançam. Prefere o mundo das ideias ao das pessoas."),
  c("david", "David", "Promessa e velocidade", "#3ad07a", "Você é determinad{a}, intens{a} e faz tudo por quem ama. Quer subir na vida e não aceita ficar parad{a}."),
  c("lucy", "Lucy", "Sonha com a lua", "#a0d0f0", "Você é reservad{a}, [sonhadora|sonhador|sonhadore] e muito mais forte do que parece. Guarda o coração, mas ama de verdade."),
  c("rebecca", "Rebecca", "Pequena e explosiva", "#30c0b0", "Você é intens{a}, divertid{a} e sem filtro. Entra na briga primeiro e defende os amigos com tudo."),
  c("maine", "Maine", "Líder que protege", "#a05a2a", "Você assume a liderança e cuida do grupo como família. Forte e [protetora|protetor|protetore], carrega todo mundo junto."),
  c("kiwi", "Kiwi", "Não confia em ninguém", "#7ab03a", "Você é experiente, cínic{a} e independente. Aprendeu a se proteger e nunca deixa todas as cartas na mesa."),
  c("pilar", "Pilar", "Piada pronta", "#d0a030", "Você leva a vida na brincadeira e faz todo mundo rir, até nas horas erradas. Leve e cheio de energia."),
  c("dorio", "Dorio", "Força e cuidado", "#8a5a3a", "Você é forte, calm{a} e cuida de quem está sob o seu teto. A âncora do grupo."),
  c("falco", "Falco", "Calmo ao volante", "#5a7a9a", "Você é calm{a}, confiável e prefere agir a falar. Está sempre lá quando precisam de você."),
  c("adam-smasher", "Adam Smasher", "Mais máquina que gente", "#6a6a6a", "Você é implacável, fri{a} e acredita que sentimento é fraqueza. Força bruta e nenhum medo."),
  c("weak", "Weak Kingsley", "O ex-campeão", "#b0904a", "Você já esteve no topo e conhece o peso da queda. Carrega histórias, cicatrizes e vontade de se reerguer."),
  c("d", "D", "Figura misteriosa", "#3a3a5a", "Você revela pouco e observa muito. Ninguém sabe bem quem você é, e você prefere assim."),
  c("roman", "Roman Carax", "Mercenário de contrato", "#7a3a3a", "Você é prátic{a}, atent{a} e faz o trabalho bem feito. Cada contrato tem regra, e você cumpre."),
  c("talia", "Talia Yang", "Trocou o vidro pelo cromo", "#c05ad0", "Você deixou o lugar seguro para viver a própria vida. Corajos{a} e curios{a}, prefere a liberdade ao conforto."),
];

export const CYBERPUNK_PERGUNTAS = [
  perguntaEq("funcao", "Num trabalho arriscado, a sua parte é…", [
    ["Dirigir. Ninguém me alcança.", "falco", "lucy"],
    ["Invadir o sistema.", "alt", "kiwi"],
    ["Liderar e trazer todo mundo de volta.", "maine", "dorio"],
    ["Ir na frente, sem medo.", "rebecca", "pilar"],
  ]),
  perguntaEq("motivo", "O que te move?", [
    ["Derrubar quem manda.", "johnny", "talia"],
    ["Virar lenda.", "jackie", "panam"],
    ["Fazer justiça.", "river", "dorio"],
    ["Cumprir uma promessa.", "david", "kerry"],
  ]),
  perguntaEq("lugar", "Seu lugar na cidade:", [
    ["O deserto, longe de tudo.", "panam", "david"],
    ["A lua, ou o mais perto dela.", "lucy", "judy"],
    ["Um palco.", "kerry", "johnny"],
    ["Uma torre de vidro que eu deixei para trás.", "talia", "v"],
  ]),
  perguntaEq("dinheiro", "Como você lida com dinheiro?", [
    ["Negocio cada centavo.", "rogue", "takemura"],
    ["Guardo e não confio em ninguém.", "kiwi", "d"],
    ["Gasto com os amigos.", "jackie", "david"],
    ["Já tive muito; hoje conto moedas.", "weak", "river"],
  ]),
  perguntaEq("frase", "Qual frase é mais sua?", [
    ["\"Honra acima de tudo.\"", "takemura", "roman"],
    ["\"Quanto menos souberem de mim, melhor.\"", "d", "alt"],
    ["\"A vida é curta: ri mais.\"", "pilar", "rebecca"],
    ["\"Sentimento é fraqueza.\"", "adam-smasher", "rogue"],
  ]),
  perguntaEq("bar", "Num bar, você…", [
    ["Converso com quem parece perdido.", "judy", "falco"],
    ["Fecho um contrato.", "roman", "rogue"],
    ["Fico de olho no meu grupo.", "dorio", "river"],
    ["Pego o microfone.", "kerry", "johnny"],
  ]),
  perguntaEq("implante", "Seu implante dos sonhos:", [
    ["Braços que aguentam qualquer briga.", "rebecca", "pilar"],
    ["Um que me deixe mais rápid{a} que todo mundo.", "david", "jackie"],
    ["Um corpo inteiro de metal.", "adam-smasher", "roman"],
    ["Nenhum: quero sair do corpo de vez.", "alt", "kiwi"],
  ]),
  perguntaEq("traicao", "Quando alguém te trai, você…", [
    ["Vou atrás na hora.", "panam", "talia"],
    ["Espero o momento certo.", "takemura", "d"],
    ["Já esperava.", "kiwi", "adam-smasher"],
    ["Penso em quanto já perdi por confiar.", "weak", "judy"],
  ]),
  perguntaEq("protege", "O que você protege?", [
    ["A minha equipe.", "maine", "v"],
    ["A minha família.", "river", "falco"],
    ["Quem está debaixo do meu teto.", "dorio", "jackie"],
    ["Um lugar que eu amo.", "judy", "weak"],
  ]),
  perguntaEq("futuro", "Diante de um futuro incerto, você…", [
    ["Faço o meu próprio caminho.", "v", "maine"],
    ["Sonho em fugir.", "lucy", "weak"],
    ["Troco a segurança pela liberdade.", "talia", "panam"],
    ["Ninguém sabe o que eu vou fazer.", "d", "takemura"],
  ]),
  perguntaEq("som", "A trilha sonora da sua vida:", [
    ["Rock alto e com raiva.", "johnny", "kerry"],
    ["Qualquer coisa que dê para fazer piada.", "pilar", "rebecca"],
    ["Silêncio, para ouvir quem se aproxima.", "roman", "alt"],
  ]),
  perguntaEq("noite", "No fim da noite, você…", [
    ["Penso no que valeu a pena.", "v", "maine"],
    ["Conto os favores que me devem.", "rogue", "adam-smasher"],
    ["Dirijo pela cidade sem destino.", "falco", "lucy"],
  ]),
];

const KEYS = CYBERPUNK_CATEGORIAS.map((x) => x.key);

export const CYBERPUNK: TesteDef = {
  id: "cyberpunk",
  titulo: "Cyberpunk",
  pergunta: "Quem você seria em Cyberpunk?",
  descricao: "V, Johnny Silverhand, Judy, Panam, David, Lucy, Rebecca e mais: descubra quem de Night City tem o seu jeito.",
  emoji: "",
  cor: "#e0d030",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: CYBERPUNK_CATEGORIAS,
  aviso: "Não tem relação com a CD PROJEKT RED, a Studio Trigger nem a Netflix. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarEq(CYBERPUNK_PERGUNTAS, rand),
  calcular: (escolhas, gender) => calcularEq(escolhas, KEYS, gender),
};
