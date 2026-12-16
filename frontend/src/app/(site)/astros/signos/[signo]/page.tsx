import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import GuiaPagina, { Bloco, Lado, Lista, EntreAmigos } from "@/components/guia/GuiaPagina";
import { ELEMENT_TEXT, POINTS, hasPlacement } from "@/lib/astro";
import { GUIA_SIGNOS } from "@/lib/guia/astros";
import { amigosDoGuia } from "@/lib/guia/amigos";
import { ELEMENTOS_INFO, SIGNOS } from "@/lib/signos";

interface Props {
  params: Promise<{ signo: string }>;
}

/** Regentes que têm página própria em /astros/posicoes. */
const REGENTE_KEY: Record<string, string> = { Sol: "sol", Lua: "lua", Mercúrio: "mercurio", Vênus: "venus", Marte: "marte", Júpiter: "jupiter", Saturno: "saturno", Urano: "urano", Netuno: "netuno", Plutão: "plutao" };

const MODALIDADE_TEXTO = {
  Cardinal: "Os signos cardinais abrem as estações: têm energia de começo, iniciativa e liderança.",
  Fixo: "Os signos fixos ficam no meio das estações: sustentam, mantêm e não desistem fácil.",
  Mutável: "Os signos mutáveis fecham as estações: se adaptam, mudam de rota e fazem a ponte para o novo.",
} as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { signo } = await params;
  const s = SIGNOS.find((x) => x.key === signo);
  return { title: s ? `${s.nome} · Astros` : "Astros" };
}

/** A página de um signo: essência, forças, desafios, amor, amizade, trabalho e quem entre você e seus amigos tem algo nele. */
export default async function SignoPage({ params }: Props) {
  const { signo } = await params;
  const s = SIGNOS.find((x) => x.key === signo);
  if (!s) notFound();
  const g = GUIA_SIGNOS[s.key];
  const el = ELEMENTOS_INFO[s.elemento];
  const cor = `var(--${s.elemento})`;
  const oposto = SIGNOS[(s.index + 6) % 12];
  const anterior = SIGNOS[(s.index + 11) % 12];
  const proximo = SIGNOS[(s.index + 1) % 12];
  const href = `/astros/signos/${s.key}`;

  const amigos = await amigosDoGuia();
  const pessoas = amigos
    ? amigos.people
        .map((p) => ({ p, pontos: POINTS.filter((pt) => { const pl = p.placements[pt.key]; return hasPlacement(pl) && pl.sign === s.index; }) }))
        .filter((x) => x.pontos.length > 0)
        .map(({ p, pontos }) => ({ nome: p.name, detalhe: pontos.map((pt) => pt.label).join(", ") }))
    : null;

  const regentes = s.regente.split(" e ");

  return (
    <GuiaPagina
      voltar={{ href: "/astros/signos", texto: "Todos os signos" }}
      eyebrow={`Astros · Signo de ${el.nome.toLowerCase()}`}
      titulo={s.nome}
      subtitulo={s.frase}
      imagem={s.imagem}
      cor={cor}
      etiquetas={[s.datas, el.nome, s.modalidade, `Regente: ${s.regente}`]}
      anterior={{ href: `/astros/signos/${anterior.key}`, texto: anterior.nome }}
      proximo={{ href: `/astros/signos/${proximo.key}`, texto: proximo.nome }}
    >
      <Bloco titulo="Essência" cor={cor}>
        <p>{g.essencia}</p>
        <p className={`mt-3 text-sm font-semibold ${ELEMENT_TEXT[s.elemento]}`}>{s.palavras.join(" · ")}</p>
      </Bloco>

      <Lado>
        <Bloco titulo="Pontos fortes" cor={cor}>
          <Lista itens={g.fortes} cor={cor} />
        </Bloco>
        <Bloco titulo="Desafios" cor={cor}>
          <Lista itens={g.desafios} cor={cor} />
        </Bloco>
      </Lado>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Bloco titulo="No amor" cor={cor}>
          <p>{g.amor}</p>
        </Bloco>
        <Bloco titulo="Na amizade" cor={cor}>
          <p>{g.amizade}</p>
        </Bloco>
        <Bloco titulo="No trabalho" cor={cor}>
          <p>{g.trabalho}</p>
        </Bloco>
      </div>

      <Lado>
        <Bloco titulo={`Elemento ${el.nome.toLowerCase()}`} cor={cor}>
          <div className="flex items-start gap-4">
            <span className="relative block h-16 w-16 flex-none">
              <Image src={el.imagem} alt="" fill sizes="64px" className="object-contain" />
            </span>
            <div>
              <p className="font-semibold">{el.lema}</p>
              <p className="mt-1 text-mute">{el.texto}</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-mute">
            <span className="font-semibold text-ink">{s.modalidade}.</span> {MODALIDADE_TEXTO[s.modalidade]}
          </p>
        </Bloco>
        <Bloco titulo="Regente e combinações" cor={cor}>
          <p>
            Regido por{" "}
            {regentes.map((r, i) => (
              <span key={r}>
                {i > 0 && " e "}
                {REGENTE_KEY[r] ? (
                  <Link href={`/astros/posicoes/${REGENTE_KEY[r]}`} className={`font-semibold underline-offset-2 hover:underline ${ELEMENT_TEXT[s.elemento]}`}>
                    {r}
                  </Link>
                ) : (
                  r
                )}
              </span>
            ))}
            .
          </p>
          <p className="mt-3">
            Costuma combinar com{" "}
            {g.combina.map((k, i) => {
              const c = SIGNOS.find((x) => x.key === k)!;
              return (
                <span key={k}>
                  {i > 0 && (i === g.combina.length - 1 ? " e " : ", ")}
                  <Link href={`/astros/signos/${k}`} className={`font-semibold hover:underline ${ELEMENT_TEXT[c.elemento]}`}>
                    {c.nome}
                  </Link>
                </span>
              );
            })}
            .
          </p>
          <p className="mt-3 text-sm text-mute">
            Signo oposto:{" "}
            <Link href={`/astros/signos/${oposto.key}`} className={`font-semibold hover:underline ${ELEMENT_TEXT[oposto.elemento]}`}>
              {oposto.nome}
            </Link>
            . Opostos se complementam: um tem o que falta no outro.
          </p>
        </Bloco>
      </Lado>

      <EntreAmigos
        titulo={`${s.nome}: você e seus amigos`}
        pessoas={pessoas}
        vazio={`Ninguém entre você e seus amigos tem planetas em ${s.nome} ainda.`}
        voltarPara={href}
        cor={cor}
      />
    </GuiaPagina>
  );
}
