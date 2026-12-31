/** O que a página inicial mostra: os universos dos universos do palco, montados no servidor. */

import { godImage } from "@/components/meio/GodIcon";
import { VERSAO_RECORTES } from "@/components/testes/Simbolo";
import { CATALOGO } from "./catalogo";
import { HOUSES, HOUSE_ORDER, PETS, WOODS, patronusImage, petImage, wandImage } from "./hogwarts";
import { PATRONO_FORMAS } from "./patronos";
import { GODS } from "./semideuses";
import { CAPAS, INDISPONIVEIS, TESTES, TESTES_LISTA, hrefTeste, isTesteId, resultadosDe, type TesteDef } from "./testes";

export interface Figura {
  nome: string;
  src: string;
  /** Recorte do personagem em pé; sem isso, a figura aparece num medalhão. */
  recorte: boolean;
  /** Desenho sem fundo (brasão, varinha): aparece solto, sem a moldura redonda. */
  solto?: boolean;
  /** Só a luz, sem fundo (patrono): brilha e flutua. */
  luz?: boolean;
  /** Aumenta o recorte de quem está deitado ou de lado (o personagemEscala do resultado). */
  escala?: number;
}

export interface Universo {
  id: string;
  titulo: string;
  pergunta: string;
  cor: string;
  href: string;
  /** Mundos (Hogwarts, Meio-Sangue) não são um teste só: o botão diz "Entrar". */
  mundo: boolean;
  figuras: Figura[];
  /** A arte do universo: é o que a fatia mostra onde só há medalhão. */
  capa?: string;
  /** Onde há mais de um tipo de coisa para ver (as casas, os patronos…), cada tipo numa aba; `figuras` é a primeira. */
  abas?: { nome: string; figuras: Figura[] }[];
}

/** Quem aparece primeiro em cada universo. */
const NA_FRENTE: Record<string, string> = {
  disney: "elsa",
  "dw-dragao": "banguela",
  starwars: "vader",
  crepusculo: "bella",
  bridgerton: "daphne",
  got: "daenerys",
  wandinha: "wandinha",
  stranger: "onze",
};

function figurasDe(def: TesteDef): Figura[] {
  const todos = resultadosDe(def);
  const recorte = todos.length > 0 && todos.every((c) => c.personagem);
  return todos
    .filter((c) => c.imagem)
    .sort((a, b) => Number(b.key === NA_FRENTE[def.id]) - Number(a.key === NA_FRENTE[def.id]))
    .map((c) => ({
      nome: c.name,
      recorte,
      src: recorte ? `/images/testes/${def.id}/personagens/${c.key}.webp${VERSAO_RECORTES}` : c.imagem!,
      ...(recorte && c.personagemEscala ? { escala: c.personagemEscala } : {}),
    }));
}

/** Os patronos mais conhecidos, para a vitrine de Hogwarts. */
const PATRONOS = ["cervo", "lontra", "cavalo", "cisne", "fenix", "lobo", "lebre", "gato", "raposa", "dragao", "golfinho", "coruja"];

const figura = (nome: string, src: string | null, solto = false): Figura[] => (src ? [{ nome, src, recorte: false, solto }] : []);

/** O patrono sem o fundo azul: a versão de cada imagem em /images/patronos/luz. */
const patrono = (nome: string): Figura[] => figura(nome, patronusImage(nome)?.replace("/patronos/", "/patronos/luz/") ?? null, true).map((f) => ({ ...f, luz: true }));

/** Os mundos não são um teste só: mostram o que se descobre lá dentro. */
function doMundo(key: string): Universo["abas"] {
  if (key === "meio") return [{ nome: "Deuses", figuras: GODS.flatMap((g) => figura(g.name, godImage(g.key))) }];
  if (key !== "hogwarts") return undefined;
  return [
    { nome: "Casas", figuras: HOUSE_ORDER.flatMap((h) => figura(HOUSES[h].name, `/images/brasao-${h}.webp`, true)) },
    { nome: "Patronos", figuras: PATRONOS.flatMap((p) => patrono(PATRONO_FORMAS.find((f) => f.image === p)?.name ?? p)) },
    { nome: "Varinhas", figuras: WOODS.flatMap((w) => (wandImage(w.name)?.endsWith("/varinha.webp") ? [] : figura(w.name, wandImage(w.name), true))) },
    { nome: "Mascotes", figuras: PETS.flatMap((p) => figura(p.name, petImage(p.name))) },
  ].filter((a) => a.figuras.length);
}

/**
 * Universos com personagem e universos só de medalhão, cada grupo em ordem alfabética: os de medalhão entram a
 * intervalos iguais entre os outros, para nunca ficarem dois lado a lado.
 */
function intercalar(lista: Universo[]): Universo[] {
  const com = lista.filter((u) => u.figuras[0].recorte);
  const sem = lista.filter((u) => !u.figuras[0].recorte);
  const saida: Universo[] = [];
  let j = 0;
  com.forEach((u, i) => {
    saida.push(u);
    if (j < sem.length && i + 1 >= Math.round(((j + 1) * com.length) / (sem.length + 1))) saida.push(sem[j++]);
  });
  return [...saida, ...sem.slice(j)];
}

/** Todos os universos, cada filme de animação por si. */
export function universos(): Universo[] {
  const doCatalogo = CATALOGO.filter((i) => i.grupo === "universo" && i.key !== "animacoes" && !i.indisponivel).map((i) => {
    const abas = doMundo(i.key);
    const figuras = abas?.[0].figuras ?? (isTesteId(i.key) ? figurasDe(TESTES[i.key]) : []);
    if (!figuras.length && i.imagem) figuras.push({ nome: i.titulo, src: i.imagem, recorte: false });
    return { id: i.key, titulo: i.titulo, pergunta: i.pergunta, cor: i.cor, href: i.href, mundo: !isTesteId(i.key), figuras, abas, capa: isTesteId(i.key) ? CAPAS[i.key]?.desktop : `/images/${i.key === "meio" ? "meio-sangue" : i.key}-bg.webp` };
  });
  const filmes = TESTES_LISTA.filter((t) => t.id.startsWith("pixar-") || t.id.startsWith("dw-")).map((t) => ({
    id: t.id as string,
    titulo: t.titulo,
    pergunta: t.pergunta,
    cor: t.cor,
    href: hrefTeste(t.id),
    mundo: false,
    figuras: figurasDe(t),
    capa: CAPAS[t.id]?.desktop,
  }));
  return intercalar([...doCatalogo, ...filmes].filter((u) => u.figuras.length).sort((a, b) => a.titulo.localeCompare(b.titulo, "pt-BR")));
}

/** As capas que passam no topo: uma por universo pronto. */
export function capasDosUniversos(): string[] {
  return TESTES_LISTA.filter((t) => t.grupo === "universo" && !INDISPONIVEIS.has(t.id)).flatMap((t) => CAPAS[t.id]?.desktop ?? []);
}

/** Cada visita começa num universo diferente, sempre um com personagens recortados. */
export function sortearInicio(lista: Universo[]): number {
  const com = lista.flatMap((u, i) => (u.figuras[0].recorte ? [i] : []));
  return com[Math.floor(Math.random() * com.length)] ?? 0;
}
