import Image from "next/image";
import Link from "next/link";
import { ELEMENT_TEXT } from "@/lib/astro";
import { SIGNOS_POR_ELEMENTO, type Signo } from "@/lib/signos";
import { SectionTitle } from "./Ornament";

/** Os 12 signos agrupados por elemento: a apresentação da aba Astros para quem ainda não entrou. */
export default function Signos() {
  return (
    <section className="relative px-5 pb-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          title="Os 12 signos"
          subtitle="Cada signo pertence a um dos quatro elementos e tem uma qualidade: os cardinais começam, os fixos sustentam e os mutáveis adaptam. Clique em um signo para ver tudo sobre ele."
          titleClass="font-serif text-3xl sm:text-4xl"
          accentClass="text-mute"
        />

        <div className="grid gap-8">
          {SIGNOS_POR_ELEMENTO.map(({ elemento, signos }) => (
            <div key={elemento.key} className="grid grid-cols-1 items-center gap-5 lg:grid-cols-[17rem_1fr]">
              <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                <div className="relative h-24 w-24 flex-none lg:h-32 lg:w-32">
                  <Image src={elemento.imagem} alt="" fill sizes="128px" className="object-contain drop-shadow-[0_8px_24px_rgb(0_0_0/0.35)]" />
                </div>
                <div>
                  <p className={`font-serif text-3xl font-semibold ${ELEMENT_TEXT[elemento.key]}`}>{elemento.nome}</p>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mute">{elemento.lema}</p>
                  <p className="mt-2 hidden text-sm text-mute sm:block">{elemento.texto}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {signos.map((s) => (
                  <CartaoSigno key={s.key} s={s} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-mute">As datas são aproximadas: a troca de signo pode variar um dia conforme o ano.</p>
      </div>
    </section>
  );
}

function CartaoSigno({ s }: { s: Signo }) {
  const cor = `var(--${s.elemento})`;
  return (
    <Link
      href={`/astros/signos/${s.key}`}
      className="flex flex-col rounded-2xl bg-glass p-5 ring-1 ring-glass-line backdrop-blur-xl transition-transform hover:-translate-y-0.5"
      style={{ boxShadow: `inset 0 3px 0 ${cor}` }}
    >
      <div className="flex items-center gap-3">
        {s.imagem ? (
          <span className="relative h-18 w-18 flex-none overflow-hidden rounded-full shadow-[0_10px_24px_-10px_rgb(0_0_0/0.8)]">
            <Image src={s.imagem} alt="" fill sizes="72px" className="object-cover" />
          </span>
        ) : (
          <span
            aria-hidden
            className={`sym flex h-14 w-14 flex-none items-center justify-center rounded-full text-3xl ${ELEMENT_TEXT[s.elemento]}`}
            style={{ background: `color-mix(in srgb, ${cor} 14%, transparent)`, boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${cor} 45%, transparent)` }}
          >
            {s.glyph}
          </span>
        )}
        <div className="min-w-0">
          <p className="font-serif text-2xl font-semibold leading-none text-ink">{s.nome}</p>
          <p className="mt-1 text-xs text-mute">{s.datas}</p>
        </div>
      </div>
      <p className="mt-3 text-xs text-mute">
        {s.modalidade} · regido por {s.regente}
      </p>
      <p className={`mt-1 text-sm font-semibold ${ELEMENT_TEXT[s.elemento]}`}>{s.palavras.join(" · ")}</p>
      <p className="mt-2 text-sm text-ink/85">{s.frase}</p>
    </Link>
  );
}
