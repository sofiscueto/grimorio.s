/**
 * Números angelicais: sequências repetidas (111, 444, 777…) que a pessoa vê no relógio, na placa do carro ou no
 * troco, e que a numerologia popular lê como recado. Frases escritas para o site, por diversão, sem gênero (o
 * Místico não pergunta feminino ou masculino).
 */

export interface NumeroAngelical {
  numero: string;
  titulo: string;
  texto: string;
}

export const NUMEROS_ANGELICAIS: NumeroAngelical[] = [
  { numero: "000", titulo: "Recomeço", texto: "Tudo zerado e em aberto. Um ciclo novo começa, e o que você decidir agora tem força de semente." },
  { numero: "111", titulo: "Pensamento vira realidade", texto: "Preste atenção no que anda pensando: as ideias estão saindo do papel rápido. Pense no que quer, não no que teme." },
  { numero: "222", titulo: "Confiança e parceria", texto: "As coisas estão se alinhando, mesmo que ainda não pareça. Tenha paciência e cuide das suas parcerias." },
  { numero: "333", titulo: "Criatividade e apoio", texto: "Você tem apoio nessa caminhada. É hora de se expressar, criar e mostrar quem você é sem pedir licença." },
  { numero: "444", titulo: "Proteção e base firme", texto: "Você está no caminho certo e tem proteção. Continue construindo com calma: a base que você levanta agora vai durar." },
  { numero: "555", titulo: "Mudança chegando", texto: "Uma virada grande se aproxima. Solte o que já não serve e abra espaço para o novo entrar." },
  { numero: "666", titulo: "Equilíbrio", texto: "Um lembrete para voltar ao centro: corpo, casa e afeto. Menos preocupação com o que falta, mais cuidado com o que já tem." },
  { numero: "777", titulo: "Sorte e intuição", texto: "O que você procura está em sintonia com você. Confie na intuição: ela está mais certa do que nunca." },
  { numero: "888", titulo: "Abundância", texto: "Fase de colheita: dinheiro, reconhecimento e retorno do esforço. O que você plantou começa a voltar." },
  { numero: "999", titulo: "Fim de ciclo", texto: "Algo está terminando para dar lugar ao que vem. Feche essa porta com gratidão e sem olhar demais para trás." },
  { numero: "1010", titulo: "Novo nível", texto: "Você está subindo de fase. Mantenha o foco e acredite no passo que está dando." },
  { numero: "1111", titulo: "Portal dos pedidos", texto: "O número mais famoso: pense no que você mais quer. É o momento de alinhar desejo e atitude." },
  { numero: "1212", titulo: "Fé no processo", texto: "Saia da zona de conforto: o próximo passo parece grande, mas você tem tudo o que precisa para ele." },
  { numero: "1234", titulo: "Um passo de cada vez", texto: "Tudo em ordem, na sequência certa. Não pule etapas: o caminho está se abrindo degrau por degrau." },
  { numero: "2222", titulo: "Paciência recompensada", texto: "O que você espera está mais perto do que parece. Continue acreditando e não desista na reta final." },
];

/** Procura o número digitado ("444", "4 4 4", "11:11", "12h12"): só os dígitos contam. */
export function buscarAngelical(texto: string): NumeroAngelical | undefined {
  const n = texto.replace(/\D/g, "");
  return n ? NUMEROS_ANGELICAIS.find((a) => a.numero === n) : undefined;
}
