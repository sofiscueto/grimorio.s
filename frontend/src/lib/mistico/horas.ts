/**
 * Horas e datas iguais: o que dizem as horas repetidas (11:11), espelhadas (12:21) e as datas iguais (12/12).
 * Frases curtas escritas para o site, como brincadeira de "sinal do universo".
 * Também destaca, no perfil, quando a data ou a hora de nascimento tem números repetidos ou espelhados.
 */

import type { DataNascimento, HoraNascimento } from "./data";

export type TipoHora = "igual" | "espelhada" | "data" | "data-espelhada";

export interface HoraEspecial {
  /** Como aparece: "11:11" ou "12/12". */
  valor: string;
  tipo: TipoHora;
  frase: string;
}

const h = (valor: string, frase: string): HoraEspecial => ({ valor, tipo: "igual", frase });
const e = (valor: string, frase: string): HoraEspecial => ({ valor, tipo: "espelhada", frase });
const d = (valor: string, frase: string): HoraEspecial => ({ valor, tipo: "data", frase });
const de = (valor: string, frase: string): HoraEspecial => ({ valor, tipo: "data-espelhada", frase });

export const HORAS_ESPECIAIS: HoraEspecial[] = [
  // Horas iguais
  h("00:00", "Um recomeço: tudo está em aberto. Bom momento para fazer um pedido."),
  h("01:01", "Alguém está pensando em você com carinho."),
  h("02:02", "Paciência: o que você espera está a caminho."),
  h("03:03", "Hora de ouvir a intuição em vez do medo."),
  h("04:04", "Cuide da base: corpo, casa e rotina."),
  h("05:05", "Uma mudança boa vem chegando. Deixe a porta aberta."),
  h("06:06", "Olhe para quem você ama: alguém precisa de um abraço."),
  h("07:07", "Você está no caminho certo, mesmo sem ver o fim."),
  h("08:08", "Seu esforço vai ser reconhecido."),
  h("09:09", "Um ciclo está terminando para outro começar."),
  h("10:10", "Confie em você: a ideia que teve é boa."),
  h("11:11", "O portal dos pedidos: pense no que você mais quer."),
  h("12:12", "Equilíbrio: nem tanto ao céu, nem tanto à terra."),
  h("13:13", "Transforme o que incomoda em movimento."),
  h("14:14", "Fale o que sente: alguém precisa ouvir."),
  h("15:15", "Liberdade: experimente algo diferente hoje."),
  h("16:16", "Não carregue tudo nas costas. Peça ajuda."),
  h("17:17", "Uma boa notícia está perto."),
  h("18:18", "Deixe ir o que não cabe mais na sua vida."),
  h("19:19", "Você está mais forte do que imagina."),
  h("20:20", "Uma parceria (de amor ou de amizade) vai crescer."),
  h("21:21", "Celebre as pequenas vitórias do dia."),
  h("22:22", "Seus sonhos estão tomando forma. Continue."),
  h("23:23", "Descanse: amanhã tudo fica mais claro."),
  // Horas espelhadas
  e("01:10", "Uma nova fase começa com um pequeno passo."),
  e("02:20", "Alguém próximo quer se reaproximar."),
  e("03:30", "Sua criatividade está em alta. Use."),
  e("04:40", "Organize uma coisa só e o resto se ajeita."),
  e("05:50", "Aceite o convite inesperado."),
  e("10:01", "Olhe para dentro antes de decidir."),
  e("12:21", "O que vai, volta: seja gentil."),
  e("13:31", "Um segredo está para ser revelado."),
  e("14:41", "Mude a rota sem medo."),
  e("15:51", "Diga sim para a aventura."),
  e("20:02", "Alguém sente a sua falta."),
  e("21:12", "Uma lembrança boa vai voltar hoje."),
  e("23:32", "Feche o dia com gratidão."),
  // Datas iguais
  d("01/01", "Dia de começos: tudo que nasce hoje tem força."),
  d("02/02", "Dia das parcerias e dos laços."),
  d("03/03", "Dia de criar e se expressar."),
  d("04/04", "Dia de construir com calma."),
  d("05/05", "Dia de mudar e se mexer."),
  d("06/06", "Dia de cuidar de quem você ama."),
  d("07/07", "Dia de pensar e se conhecer."),
  d("08/08", "Dia de prosperidade e conquistas."),
  d("09/09", "Dia de encerrar o que já deu o que tinha que dar."),
  d("10/10", "Dia de recomeçar com mais experiência."),
  d("11/11", "Dia de pedidos e de intuição forte."),
  d("12/12", "Dia de fechar o ano em equilíbrio."),
  // Datas espelhadas
  de("10/01", "Começo de ano refletido: o que você planta agora, colhe depois."),
  de("01/10", "Um novo ciclo no último trimestre."),
  de("20/02", "Laços que se olham no espelho: amizade em dobro."),
  de("30/03", "Criatividade refletida: uma ideia volta melhor."),
  de("21/12", "O ano se despede olhando para trás com carinho."),
];

const dois = (n: number) => String(n).padStart(2, "0");

/** Procura uma hora ("11:11", "1111", "11h11") ou data ("12/12") digitada. */
export function buscarHora(texto: string): HoraEspecial | undefined {
  const t = texto.trim().toLowerCase();
  const hora = t.match(/^(\d{1,2})\s*[:h.]?\s*(\d{2})$/);
  if (hora && !t.includes("/")) {
    const v = `${dois(+hora[1])}:${hora[2]}`;
    const achada = HORAS_ESPECIAIS.find((x) => x.valor === v);
    if (achada) return achada;
  }
  const data = t.match(/^(\d{1,2})\s*\/\s*(\d{1,2})$/);
  if (data) return HORAS_ESPECIAIS.find((x) => x.valor === `${dois(+data[1])}/${dois(+data[2])}`);
  return undefined;
}

export interface Destaque {
  titulo: string;
  texto: string;
}

const reverso = (s: string) => s.split("").reverse().join("");

/** O que a data e a hora de nascimento têm de repetido ou espelhado (pode ser nada). */
export function destaquesDoNascimento(data: DataNascimento, hora?: HoraNascimento | null): Destaque[] {
  const out: Destaque[] = [];
  const dd = dois(data.dia), mm = dois(data.mes), aaaa = String(data.ano);
  const diaMes = HORAS_ESPECIAIS.find((x) => x.valor === `${dd}/${mm}`);
  if (diaMes) out.push({ titulo: diaMes.tipo === "data" ? `Data igual: ${diaMes.valor}` : `Data espelhada: ${diaMes.valor}`, texto: diaMes.frase });
  const tudo = `${dd}${mm}${aaaa}`;
  if (tudo === reverso(tudo)) out.push({ titulo: `Data palíndromo: ${dd}/${mm}/${aaaa}`, texto: "A data inteira se lê igual de trás para frente. Rara e especial." });
  if (dd === aaaa.slice(2)) out.push({ titulo: `Dia e ano iguais: ${dd} e ${aaaa}`, texto: "O dia se repete no final do ano: o número tem força dobrada na sua vida." });
  if (dd[0] === dd[1] && !diaMes) out.push({ titulo: `Dia repetido: ${dd}`, texto: "Nasceu num dia de números iguais, sinal de energia concentrada." });
  if (/(\d)\1\1/.test(aaaa)) out.push({ titulo: `Ano com número triplo: ${aaaa}`, texto: "O mesmo número três vezes seguidas no ano: intensidade em tudo que faz." });
  if (hora) {
    const v = `${dois(hora.hora)}:${dois(hora.minuto)}`;
    const achada = HORAS_ESPECIAIS.find((x) => x.valor === v);
    if (achada) out.push({ titulo: `Nasceu às ${v} (hora ${achada.tipo === "igual" ? "igual" : "espelhada"})`, texto: achada.frase });
  }
  return out;
}

export const TIPOS_HORA: { tipo: TipoHora; titulo: string }[] = [
  { tipo: "igual", titulo: "Horas iguais" },
  { tipo: "espelhada", titulo: "Horas espelhadas" },
  { tipo: "data", titulo: "Datas iguais" },
  { tipo: "data-espelhada", titulo: "Datas espelhadas" },
];
