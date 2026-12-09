/**
 * O que aparece no menu de cima: todos os mundos (os três principais e cada teste) e as seções do guia.
 * Arquivo leve de propósito (o cabeçalho roda no navegador): não importa os testes inteiros.
 * Ao criar um teste novo, acrescente-o em MUNDOS_NAV e, se tiver página de resultados, em GUIA_NAV.
 */

export interface ItemMundo {
  titulo: string;
  href: string;
  /** Linha curta abaixo do título. */
  sub: string;
  cor: string;
  imagem: string;
}

export const MUNDOS_NAV: { titulo: string; itens: ItemMundo[] }[] = [
  {
    titulo: "Universos",
    itens: [
      { titulo: "Hogwarts", href: "/hogwarts", sub: "Casa, varinha e patrono", cor: "#d9b24a", imagem: "/images/hogwarts-bg.png" },
      { titulo: "Meio-Sangue", href: "/meio-sangue", sub: "Quem é seu parente divino?", cor: "#e0ab4a", imagem: "/images/meio-sangue-bg.png" },
      { titulo: "Nárnia", href: "/testes/narnia", sub: "Qual irmão Pevensie você seria?", cor: "#e0a526", imagem: "/images/testes/narnia-bg.png" },
      { titulo: "Avatar", href: "/testes/avatar", sub: "Qual elemento você dobraria?", cor: "#7a5cf0", imagem: "/images/testes/avatar-bg.png" },
      { titulo: "Tinker Bell", href: "/testes/fadas", sub: "Qual seria o seu talento de fada?", cor: "#3f9d4a", imagem: "/images/testes/fadas-bg.png" },
      { titulo: "Jogos Vorazes", href: "/testes/vorazes", sub: "De qual distrito você seria?", cor: "#c0392b", imagem: "/images/testes/vorazes-bg.png" },
      { titulo: "Divergente", href: "/testes/divergente", sub: "Qual seria a sua facção?", cor: "#e0482d", imagem: "/images/testes/divergente-bg.png" },
      { titulo: "Terra-média", href: "/testes/terra-media", sub: "Qual povo da Terra-média seria o seu?", cor: "#c9a227", imagem: "/images/testes/terra-media-bg.png" },
      { titulo: "Winx", href: "/testes/winx", sub: "Qual fada Winx você seria?", cor: "#e85aa8", imagem: "/images/testes/winx-bg.png" },
      { titulo: "Caçadores de Sombras", href: "/testes/cacadores", sub: "Qual seria o seu lugar no Mundo das Sombras?", cor: "#5b6fd6", imagem: "/images/testes/cacadores-bg.png" },
    ],
  },
  {
    titulo: "Personalidade",
    itens: [
      { titulo: "Astros", href: "/astros", sub: "O mapa astral de cada um", cor: "#a68cff", imagem: "/images/astros-bg.png" },
      { titulo: "MBTI", href: "/testes/mbti", sub: "Qual é o seu tipo de personalidade?", cor: "#8e6cf0", imagem: "/images/testes/mbti-bg.png" },
      { titulo: "Linguagem do amor", href: "/testes/amor", sub: "Qual é a sua linguagem do amor?", cor: "#e8608a", imagem: "/images/testes/amor-bg.png" },
      { titulo: "Dere", href: "/testes/dere", sub: "Qual é o seu tipo de dere?", cor: "#ff7eb6", imagem: "/images/testes/mbti-bg.png" },
    ],
  },
];

export const TODOS_MUNDOS: ItemMundo[] = MUNDOS_NAV.flatMap((g) => g.itens);

export interface SecaoGuia {
  titulo: string;
  cor: string;
  links: { texto: string; href: string }[];
}

export const GUIA_NAV: SecaoGuia[] = [
  {
    titulo: "Astros",
    cor: "#a68cff",
    links: [
      { texto: "Os 12 signos", href: "/astros/signos" },
      { texto: "Posições do mapa", href: "/astros/posicoes" },
      { texto: "Lilith", href: "/astros/posicoes/lilith" },
      { texto: "Meio do Céu", href: "/astros/posicoes/mc" },
    ],
  },
  {
    titulo: "Hogwarts",
    cor: "#d9b24a",
    links: [
      { texto: "As quatro casas", href: "/hogwarts/casas" },
      { texto: "Madeiras e núcleos", href: "/hogwarts/varinhas" },
      { texto: "Patronos", href: "/hogwarts/patronos" },
    ],
  },
  {
    titulo: "Meio-Sangue",
    cor: "#e0ab4a",
    links: [{ texto: "Os deuses", href: "/meio-sangue/deuses" }],
  },
  {
    titulo: "Testes",
    cor: "#e879b9",
    links: [
      { texto: "Os 16 tipos do MBTI", href: "/guia#mbti" },
      { texto: "Distritos de Panem", href: "/guia#vorazes" },
      { texto: "Facções de Divergente", href: "/guia#divergente" },
      { texto: "Todos os resultados", href: "/guia#testes" },
    ],
  },
];

/** O mundo da página atual (o de caminho mais longo que combina), para a cor do cabeçalho. */
export function mundoAtual(pathname: string): ItemMundo | undefined {
  return TODOS_MUNDOS.filter((m) => pathname === m.href || pathname.startsWith(`${m.href}/`)).sort((a, b) => b.href.length - a.href.length)[0];
}
