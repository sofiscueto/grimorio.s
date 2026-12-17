import Simbolo, { SOBRA_PERSONAGEM, temPersonagem } from "@/components/testes/Simbolo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { CabecalhoSecao, GradeLadrilhos, Ladrilho } from "@/components/guia/Ladrilhos";
import HouseCrest from "@/components/hogwarts/HouseCrest";
import { godImage } from "@/components/meio/GodIcon";
import { POINTS, pointImage } from "@/lib/astro";
import { GUIA_PONTOS } from "@/lib/guia/astros";
import { MUNDOS_NAV } from "@/lib/navegacao";
import { CORES, HOUSES, HOUSE_ORDER, WOODS, coreImage, patronusImage, slug, wandImage } from "@/lib/hogwarts";
import { PATRONO_FORMAS } from "@/lib/patronos";
import { GODS, genderizeAmbos } from "@/lib/semideuses";
import { SIGNOS } from "@/lib/signos";
import { CAPAS, DENTRO_DE_MUNDO, INDISPONIVEIS, TESTES_LISTA, resultadosDe } from "@/lib/testes";

export const metadata: Metadata = { title: "Guia" };

/** Testes com página de resultados (os de escolha direta, como o time do coração, não têm). */
// só os testes prontos (INDISPONIVEIS fica de fora até ficar pronto)
const COM_GUIA = TESTES_LISTA.filter((t) => !t.escolha && !INDISPONIVEIS.has(t.id) && !DENTRO_DE_MUNDO[t.id]);
const ASTROS = "#a68cff", HOGWARTS = "#d9b24a", MEIO = "#e0ab4a";
const TESTES_GUIA = new Map<string, (typeof COM_GUIA)[number]>(COM_GUIA.map((t) => [`/testes/${t.id}`, t]));

/**
 * O guia inteiro numa página, nos mesmos grupos do menu Mundos (Universos, Personalidade, Místico...).
 * Dentro de cada grupo, tudo em ordem alfabética e com o mesmo formato: nenhum universo vem como especial.
 */
export default function GuiaPage() {
  // Patronos de amostra: um de cada imagem, só os que já têm ilustração
  const patronos = [...new Map(PATRONO_FORMAS.filter((f) => patronusImage(f.name)).map((f) => [f.image, f])).values()].slice(0, 6);

  const cartao = (href: string): ReactNode => {
    if (href === "/astros")
      return (
        <Cartao key={href} id="astros" titulo="Astros" pergunta="Cada planeta estava em um signo na hora em que você nasceu." cor={ASTROS} capa="/images/astros-bg.webp" href="/astros" link="Abrir Astros">
          <Parte titulo="Os 12 signos" href="/astros/signos">
            <GradeLadrilhos>
              {SIGNOS.map((s) => (
                <Ladrilho key={s.key} href={`/astros/signos/${s.key}`} imagem={s.imagem} nome={s.nome} sub={s.datas} cor={ASTROS} />
              ))}
            </GradeLadrilhos>
          </Parte>
          <Parte titulo="As posições do mapa" href="/astros/posicoes">
            <GradeLadrilhos>
              {POINTS.map((p) => (
                <Ladrilho key={p.key} href={`/astros/posicoes/${p.key}`} imagem={pointImage(p.key)} nome={p.label} sub={GUIA_PONTOS[p.key].resumo} forma="livre" cor={ASTROS} />
              ))}
            </GradeLadrilhos>
          </Parte>
        </Cartao>
      );
    if (href === "/hogwarts")
      return (
        <Cartao key={href} id="hogwarts" titulo="Hogwarts" pergunta="Casa, varinha e patrono: o que cada resultado diz sobre quem o recebe." cor={HOGWARTS} capa="/images/hogwarts-bg.webp" href="/hogwarts" link="Abrir Hogwarts">
          <Parte titulo="As quatro casas" href="/hogwarts/casas">
            <GradeLadrilhos>
              {HOUSE_ORDER.map((h) => (
                <Ladrilho
                  key={h}
                  href={`/hogwarts/casas/${h}`}
                  visual={<HouseCrest house={h} className="h-full w-full" />}
                  nome={HOUSES[h].name}
                  sub={HOUSES[h].values.join(" · ")}
                  forma="livre"
                  cor={HOUSES[h].color}
                  largura="largo"
                />
              ))}
            </GradeLadrilhos>
          </Parte>
          <Parte titulo="Os núcleos" href="/hogwarts/varinhas">
            <GradeLadrilhos>
              {CORES.map((c) => (
                <Ladrilho key={c.name} href={`/hogwarts/nucleos/${slug(c.name)}`} imagem={coreImage(c.name)} nome={c.name} sub={c.hint} cor={HOGWARTS} />
              ))}
            </GradeLadrilhos>
          </Parte>
          <Parte titulo="As madeiras" href="/hogwarts/varinhas">
            <GradeLadrilhos>
              {WOODS.map((w) => (
                <Ladrilho key={w.name} href={`/hogwarts/varinhas/${slug(w.name)}`} imagem={wandImage(w.name)} nome={w.name} sub={w.hint} forma="livre" cor={HOGWARTS} />
              ))}
            </GradeLadrilhos>
          </Parte>
          <Parte titulo="Os patronos" href="/hogwarts/patronos" link={`Ver os ${PATRONO_FORMAS.length} patronos`}>
            <GradeLadrilhos>
              {patronos.map((f) => (
                <Ladrilho key={f.name} href={`/hogwarts/patronos/${slug(f.name)}`} imagem={patronusImage(f.name)} nome={f.name} forma="quadrada" cor="#8fb3ff" />
              ))}
            </GradeLadrilhos>
          </Parte>
        </Cartao>
      );
    if (href === "/meio-sangue")
      return (
        <Cartao key={href} id="meio-sangue" titulo="Meio-Sangue" pergunta="Quem é cada deus, como costumam ser os filhos e os dons que eles herdam." cor={MEIO} capa="/images/meio-sangue-bg.webp" href="/meio-sangue" link="Abrir Meio-Sangue" fonte="font-greek">
          <GradeLadrilhos>
            {GODS.map((g) => (
              <Ladrilho key={g.key} href={`/meio-sangue/deuses/${g.key}`} imagem={godImage(g.key)} nome={g.name} sub={g.cabin ? `Chalé ${g.cabin}` : "Sem chalé"} cor={g.color} fonteNome="font-greek" />
            ))}
          </GradeLadrilhos>
        </Cartao>
      );
    const t = TESTES_GUIA.get(href);
    if (!t) return null;
    return (
      <Cartao key={href} id={t.id} titulo={t.titulo} pergunta={t.pergunta} cor={t.cor} capa={CAPAS[t.id]?.desktop ?? CAPAS[t.id]?.mobile} href={`/testes/${t.id}`} link="Fazer o teste">
        <GradeLadrilhos>
          {resultadosDe(t).map((c, _, todos) => (
            <Ladrilho
              key={c.key}
              href={`/testes/${t.id}/${c.key}`}
              imagem={c.imagem}
              nome={c.name}
              sub={c.sub ? genderizeAmbos(c.sub) : undefined}
              cor={c.color}
              // com recorte do personagem: o mesmo medalhão com o personagem ao lado que aparece dentro do teste
              destaque={
                temPersonagem(c, 88) ? (
                  <span className="block flex-none" style={{ paddingTop: Math.round(88 * SOBRA_PERSONAGEM) }}>
                    <Simbolo c={c} px={88} />
                  </span>
                ) : undefined
              }
              // 8 ou 16 resultados: de 4 em 4, para não sobrar linha quebrada
              largura={todos.length > 6 && todos.length % 4 === 0 && todos.length % 6 !== 0 ? "quatro" : "normal"}
            />
          ))}
        </GradeLadrilhos>
      </Cartao>
    );
  };

  // Os grupos do menu, cada um só com o que tem guia
  const grupos = MUNDOS_NAV.map((g) => ({ titulo: g.titulo, id: idDe(g.titulo), cartoes: g.itens.map((m) => cartao(m.href)).filter(Boolean) })).filter(
    (g) => g.cartoes.length > 0,
  );

  return (
    <main className="sky relative flex-grow overflow-clip px-4 pb-24 pt-28 text-ink sm:px-6 md:px-8 md:pt-32">
      <div className="relative mx-auto max-w-6xl">
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-violet">Guia do Grimório</p>
          <h1 className="mt-3 font-serif text-5xl font-medium sm:text-6xl">Tudo explicado</h1>
          <p className="mt-4 text-base text-mute text-pretty sm:text-lg">
            Clique em qualquer coisa para ver o que ela quer dizer. Quem entrou vê também quem, entre você e seus amigos, tem cada uma.
          </p>
        </header>

        {/* Atalhos para os grupos, que acompanham a rolagem */}
        <nav
          aria-label="Ir para"
          className="sticky top-[4.5rem] z-30 mx-auto mt-10 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-surface/85 p-1 shadow-[0_10px_30px_-18px_rgb(0_0_0/0.4)] ring-1 ring-ink/10 backdrop-blur-xl"
        >
          {grupos.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="flex-none rounded-full px-3 py-1.5 text-xs font-semibold text-mute transition-colors hover:bg-ink/[0.06] hover:text-ink sm:px-4 sm:text-sm">
              {g.titulo}
            </a>
          ))}
        </nav>

        {grupos.map((g) => (
          <section key={g.id} id={g.id} className="mt-16 scroll-mt-32 sm:mt-20">
            <div aria-hidden className="mx-auto mb-8 h-px max-w-md bg-linear-to-r from-transparent via-violet/60 to-transparent" />
            <CabecalhoSecao titulo={g.titulo} />
            <div className="grid gap-5">{g.cartoes}</div>
          </section>
        ))}
      </div>
    </main>
  );
}

function idDe(titulo: string) {
  return titulo.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, "-");
}

/** Um mundo ou teste: capa com o título e, embaixo, tudo o que dá para abrir. Todos no mesmo formato. */
function Cartao({
  id,
  titulo,
  pergunta,
  cor,
  capa,
  href,
  link,
  fonte = "font-serif",
  children,
}: {
  id: string;
  titulo: string;
  pergunta: string;
  cor: string;
  capa?: string;
  href: string;
  link: string;
  fonte?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-32 overflow-hidden rounded-3xl bg-glass ring-1 ring-glass-line backdrop-blur-xl">
      <div className="relative flex min-h-32 flex-col items-center justify-end px-5 pb-5 pt-10 text-center sm:min-h-36">
        {capa && <Image src={capa} alt="" fill sizes="(min-width:1152px) 1152px, 100vw" className="object-cover opacity-45" />}
        <span aria-hidden className="absolute inset-0 bg-linear-to-t from-bg/95 via-bg/50 to-transparent" />
        <h3 className={`relative ${fonte} text-3xl font-semibold`} style={{ color: `color-mix(in srgb, ${cor} 75%, var(--ink))` }}>
          {titulo}
        </h3>
        <p className="relative mt-1 text-sm text-ink/80">{pergunta}</p>
      </div>
      <div className="grid gap-10 px-3 pb-5 sm:px-5">{children}</div>
      <div className="pb-5 text-center">
        <Link href={href} className="inline-flex items-center gap-1.5 text-sm font-semibold hover:underline" style={{ color: `color-mix(in srgb, ${cor} 75%, var(--ink))` }}>
          {link}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

function Parte({ titulo, href, link = "Ver todos", children }: { titulo: string; href: string; link?: string; children: ReactNode }) {
  return (
    <div>
      <CabecalhoSecao titulo={titulo} tamanho="pequeno" />
      {children}
      <div className="mt-4 text-center">
        <Link href={href} className="inline-flex items-center gap-1.5 text-sm text-mute hover:text-ink">
          {link}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
