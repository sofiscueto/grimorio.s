/**
 * Cálculos do grupo Místico que saem da data de nascimento (não são testes de perguntas):
 * Arcano de nascimento, Numerologia, Astrologia chinesa e Horas iguais. Cada um tem a página /mistico/<id>,
 * aparece no perfil de cada pessoa (Astros) e mostra os amigos lado a lado. Nada é guardado no backend:
 * tudo é calculado na hora a partir do campo "Nascimento" (e do "Nome completo de nascimento", na numerologia).
 */

export const MISTICO_IDS = ["arcano", "numerologia", "chines", "horas"] as const;
export type MisticoId = (typeof MISTICO_IDS)[number];

export const isMisticoId = (value: string): value is MisticoId => (MISTICO_IDS as readonly string[]).includes(value);

export interface MisticoDef {
  id: MisticoId;
  titulo: string;
  pergunta: string;
  descricao: string;
  cor: string;
  /** Capa: cartão do catálogo, menu e topo da página. */
  capa: { desktop: string; mobile: string };
  /** Texto do botão no catálogo. */
  acao: string;
}

const capa = (id: MisticoId) => ({ desktop: `/images/mistico/${id}-bg.webp`, mobile: `/images/mistico/${id}-bg-mobile.webp` });

export const MISTICOS: Record<MisticoId, MisticoDef> = {
  arcano: {
    id: "arcano",
    titulo: "Arcano de nascimento",
    pergunta: "Qual é o seu Arcano de nascimento?",
    descricao: "Somando os números da sua data de nascimento, sai uma das 22 cartas dos Arcanos Maiores do Tarot.",
    cor: "#9a6cf0",
    capa: capa("arcano"),
    acao: "Ver o seu arcano",
  },
  numerologia: {
    id: "numerologia",
    titulo: "Numerologia",
    pergunta: "Quais são os seus números?",
    descricao: "Caminho de vida pela data de nascimento; Expressão, Alma e Personalidade pelo nome completo de nascimento.",
    cor: "#c9a227",
    capa: capa("numerologia"),
    acao: "Ver os seus números",
  },
  chines: {
    id: "chines",
    titulo: "Astrologia chinesa",
    pergunta: "Qual é o seu signo no horóscopo chinês?",
    descricao: "O animal e o elemento do ano lunar em que você nasceu, contando a partir do Ano Novo Chinês.",
    cor: "#d9482b",
    capa: capa("chines"),
    acao: "Ver o seu signo chinês",
  },
  horas: {
    id: "horas",
    titulo: "Horas e datas iguais",
    pergunta: "O que quer dizer 11:11?",
    descricao: "Horas iguais, horas espelhadas e datas repetidas: digite uma e veja o recado. E quem, entre você e seus amigos, nasceu num número especial.",
    cor: "#5a9ae0",
    capa: capa("horas"),
    acao: "Consultar uma hora",
  },
};

export const MISTICOS_LISTA: MisticoDef[] = MISTICO_IDS.map((id) => MISTICOS[id]);

/** Aviso fixo das páginas do grupo Místico. */
export const AVISO_MISTICO = "Feito por diversão: os significados foram escritos para o site e não são previsão nem conselho.";
