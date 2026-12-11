import Simbolo, { SOBRA_PERSONAGEM, temPersonagem } from "@/components/testes/Simbolo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { CabecalhoSecao, GradeLadrilhos, Ladrilho } from "@/components/guia/Ladrilhos";
import HouseCrest from "@/components/hogwarts/HouseCrest";
import { godImage } from "@/components/meio/GodIcon";
import { POINTS, pointImage } from "@/lib/astro";
import { GUIA_PONTOS } from "@/lib/guia/astros";
import { CORES, HOUSES, HOUSE_ORDER, WOODS, coreImage, patronusImage, slug, wandImage } from "@/lib/hogwarts";
import { PATRONO_FORMAS } from "@/lib/patronos";
import { GODS, genderizeAmbos } from "@/lib/semideuses";
import { SIGNOS } from "@/lib/signos";
import { CAPAS, INDISPONIVEIS, TESTES_LISTA, resultadosDe } from "@/lib/testes";

export const metadata: Metadata = { title: "Guia" };

/** Testes com página de resultados (os de escolha direta, como o time do coração, não têm). */
// só os testes prontos (INDISPONIVEIS fica de fora até ficar pronto)
const COM_GUIA = TESTES_LISTA.filter((t) => !t.escolha && !INDISPONIVEIS.has(t.id));
const ASTROS = "#a68cff", HOGWARTS = "#d9b24a", MEIO = "#e0ab4a", TESTES = "#e879b9";

const INDICE = [
  { id: "astros", titulo: "Astros", texto: `${SIGNOS.length} signos e ${POINTS.length} posições do mapa`, cor: ASTROS, imagem: "/images/astros-bg.webp" },
  { id: "hogwarts", titulo: "Hogwarts", texto: `4 casas, ${WOODS.length + CORES.length} partes de varinha e ${PATRONO_FORMAS.length} patronos`, cor: HOGWARTS, imagem: "/images/hogwarts-bg.webp" },
  { id: "meio-sangue", titulo: "Meio-Sangue", texto: `${GODS.length} deuses e o que cada um passa para os filhos`, cor: MEIO, imagem: "/images/meio-sangue-bg.webp" },
  { id: "testes", titulo: "Testes", texto: `${COM_GUIA.reduce((n, t) => n + resultadosDe(t).length, 0)} resultados de ${COM_GUIA.length} testes`, cor: TESTES, imagem: "/images/testes/narnia-bg.webp" },
];

/** O guia inteiro numa página: um índice com os quatro mundos e, em cada um, tudo o que dá para abrir. Aberto a todos. */
export default function GuiaPage() {
  // Patronos de amostra: um de cada imagem, só os que já têm ilustração
  const patronos = [...new Map(PATRONO_FORMAS.filter((f) => patronusImage(f.name)).map((f) => [f.image, f])).values()].slice(0, 6);

  return (
    <main className="sky relative flex-grow overflow-clip px-4 pb-24 pt-28 text-ink sm:px-6 md:px-8 md:pt-32">
      <div className="relative mx-auto max-w-6xl">
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-violet">Guia do Grimório</p>
          <h1 className="mt-3 font-serif text-5xl font-medium sm:text-6xl">Tudo explicado</h1>
          <p className="mt-4 text-base text-mute text-pretty sm:text-lg">
            Escolha um mundo e clique em qualquer coisa para ver o que ela quer dizer. Quem entrou vê também quem da turma tem cada uma.
          </p>
        </header>

        {/* Índice: os quatro mundos */}
        <nav aria-label="Mundos do guia" className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {INDICE.map((m) => (
            <a
              key={m.id}
              href={`#${m.id}`}
              className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-3xl p-4 ring-1 ring-white/10 sm:aspect-[16/10] sm:p-5"
            >
              <Image src={m.imagem} alt="" fill sizes="(min-width:1024px) 280px, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <span aria-hidden className="absolute inset-0 bg-linear-to-t from-black/85 via-black/40 to-black/5" />
              <span aria-hidden className="absolute inset-x-0 top-0 h-1" style={{ background: m.cor }} />
              <span className="relative font-serif text-2xl font-semibold text-white sm:text-3xl">{m.titulo}</span>
              <span className="relative mt-0.5 text-xs text-white/75 sm:text-sm">{m.texto}</span>
              <ArrowDown className="absolute right-4 top-4 h-4 w-4 text-white/60 transition-transform group-hover:translate-y-0.5" />
            </a>
          ))}
        </nav>

        {/* Atalhos que acompanham a rolagem */}
        <nav aria-label="Ir para" className="sticky top-[4.5rem] z-30 mx-auto mt-8 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-[#0a0b1c]/80 p-1 ring-1 ring-white/10 backdrop-blur-xl">
          {INDICE.map((m) => (
            <a key={m.id} href={`#${m.id}`} className="flex flex-none items-center rounded-full px-2.5 py-1.5 text-xs font-semibold text-white/75 transition-colors hover:bg-white/10 hover:text-white sm:px-4 sm:text-sm">
              <span className="mr-1.5 hidden h-2 w-2 rounded-full sm:inline-block" style={{ background: m.cor }} />
              {m.titulo}
            </a>
          ))}
        </nav>

        {/* Astros */}
        <Mundo id="astros" eyebrow="Astros" titulo="O céu de cada um" cor={ASTROS} href="/astros" texto="Cada planeta estava em um signo na hora em que você nasceu. O signo diz o jeito; o planeta diz sobre qual parte da vida.">
          <Parte titulo="Os 12 signos" texto="O jeito de ser de cada signo, no amor, na amizade e no trabalho." href="/astros/signos">
            <GradeLadrilhos>
              {SIGNOS.map((s) => (
                <Ladrilho key={s.key} href={`/astros/signos/${s.key}`} imagem={s.imagem} nome={s.nome} sub={s.datas} cor={ASTROS} />
              ))}
            </GradeLadrilhos>
          </Parte>
          <Parte titulo="As posições do mapa" texto="Sol, Lua e Ascendente são só o começo: do que cada ponto do mapa fala." href="/astros/posicoes">
            <GradeLadrilhos>
              {POINTS.map((p) => (
                <Ladrilho key={p.key} href={`/astros/posicoes/${p.key}`} imagem={pointImage(p.key)} nome={p.label} sub={GUIA_PONTOS[p.key].resumo} forma="livre" cor={ASTROS} />
              ))}
            </GradeLadrilhos>
          </Parte>
        </Mundo>

        {/* Hogwarts */}
        <Mundo id="hogwarts" eyebrow="Hogwarts" titulo="Casa, varinha e patrono" cor={HOGWARTS} href="/hogwarts" texto="Tudo o que as três cerimônias podem dar, e o que cada resultado diz sobre quem o recebe.">
          <Parte titulo="As quatro casas" texto="Fundador, fantasma, sala comunal e quem é de cada uma." href="/hogwarts/casas">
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
          <Parte titulo="Os núcleos" texto="O coração da varinha: cada um tem um temperamento." href="/hogwarts/varinhas">
            <GradeLadrilhos>
              {CORES.map((c) => (
                <Ladrilho key={c.name} href={`/hogwarts/nucleos/${slug(c.name)}`} imagem={coreImage(c.name)} nome={c.name} sub={c.hint} cor={HOGWARTS} />
              ))}
            </GradeLadrilhos>
          </Parte>
          <Parte titulo="As madeiras" texto="Cada madeira escolhe um tipo de bruxo." href="/hogwarts/varinhas">
            <GradeLadrilhos>
              {WOODS.map((w) => (
                <Ladrilho key={w.name} href={`/hogwarts/varinhas/${slug(w.name)}`} imagem={wandImage(w.name)} nome={w.name} sub={w.hint} forma="livre" cor={HOGWARTS} />
              ))}
            </GradeLadrilhos>
          </Parte>
          <Parte titulo="Os patronos" texto={`São ${PATRONO_FORMAS.length} formas. Cada uma diz algo sobre quem a conjura.`} href="/hogwarts/patronos" link="Ver todos os patronos">
            <GradeLadrilhos>
              {patronos.map((f) => (
                <Ladrilho key={f.name} href={`/hogwarts/patronos/${slug(f.name)}`} imagem={patronusImage(f.name)} nome={f.name} forma="quadrada" cor="#8fb3ff" />
              ))}
            </GradeLadrilhos>
          </Parte>
        </Mundo>

        {/* Meio-Sangue */}
        <Mundo id="meio-sangue" eyebrow="Meio-Sangue" titulo="Os deuses do Acampamento" cor={MEIO} href="/meio-sangue" fonte="font-greek" texto="Quem é cada deus, como costumam ser os filhos e os dons que eles herdam.">
          <GradeLadrilhos>
            {GODS.map((g) => (
              <Ladrilho key={g.key} href={`/meio-sangue/deuses/${g.key}`} imagem={godImage(g.key)} nome={g.name} sub={g.cabin ? `Chalé ${g.cabin}` : "Sem chalé"} cor={g.color} fonteNome="font-greek" />
            ))}
          </GradeLadrilhos>
        </Mundo>

        {/* Testes */}
        <Mundo id="testes" eyebrow="Testes" titulo="Cada resultado explicado" cor={TESTES} href="/testes" texto="Pontos fortes, desafios e como cada resultado aparece no dia a dia.">
          <div className="grid gap-5">
            {COM_GUIA.map((t) => {
              const capa = CAPAS[t.id]?.desktop ?? CAPAS[t.id]?.mobile;
              return (
                <section key={t.id} id={t.id} className="scroll-mt-32 overflow-hidden rounded-3xl bg-glass ring-1 ring-glass-line backdrop-blur-xl">
                  <div className="relative flex min-h-32 flex-col items-center justify-end px-5 pb-5 pt-10 text-center sm:min-h-36">
                    {capa && <Image src={capa} alt="" fill sizes="(min-width:1152px) 1152px, 100vw" className="object-cover opacity-45" />}
                    <span aria-hidden className="absolute inset-0 bg-linear-to-t from-bg/95 via-bg/50 to-transparent" />
                    <h3 className="relative font-serif text-3xl font-semibold" style={{ color: t.cor }}>
                      {t.titulo}
                    </h3>
                    <p className="relative mt-1 text-sm text-ink/80">{t.pergunta}</p>
                  </div>
                  <div className="px-3 pb-5 sm:px-5">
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
                    <div className="mt-4 text-center">
                      <Link href={`/testes/${t.id}`} className="inline-flex items-center gap-1.5 text-sm font-semibold hover:underline" style={{ color: t.cor }}>
                        Fazer o teste
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </section>
              );
            })}
          </div>
        </Mundo>
      </div>
    </main>
  );
}

function Mundo({
  id,
  eyebrow,
  titulo,
  texto,
  cor,
  href,
  fonte = "font-serif",
  children,
}: {
  id: string;
  eyebrow: string;
  titulo: string;
  texto: string;
  cor: string;
  href: string;
  fonte?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mt-16 scroll-mt-32 sm:mt-20">
      <div aria-hidden className="mx-auto mb-8 h-px max-w-md" style={{ background: `linear-gradient(90deg, transparent, ${cor}, transparent)` }} />
      <CabecalhoSecao eyebrow={eyebrow} titulo={titulo} texto={texto} cor={cor} fonte={fonte} />
      <div className="mb-8 text-center">
        <Link href={href} className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors hover:bg-glass" style={{ color: cor, boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${cor} 45%, transparent)` }}>
          Abrir {eyebrow}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="grid gap-12">{children}</div>
    </section>
  );
}

function Parte({ titulo, texto, href, link = "Ver todos", children }: { titulo: string; texto: string; href: string; link?: string; children: ReactNode }) {
  return (
    <div>
      <CabecalhoSecao titulo={titulo} texto={texto} tamanho="pequeno" />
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
