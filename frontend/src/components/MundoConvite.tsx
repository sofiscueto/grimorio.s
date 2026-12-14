import Link from "next/link";
import { ArrowRight, LogIn } from "lucide-react";
import HeroBackground from "./HeroBackground";
import { loginHref } from "@/lib/constants";
import type { Mundo } from "@/lib/mundos";
import type { ReactNode } from "react";

/**
 * O que um visitante vê num mundo antes de entrar: o cenário, o que tem lá dentro e o convite para criar a conta.
 * Depois do login, a pessoa volta para esta mesma página, já com o caderno.
 */
/** `children`: conteúdo extra do mundo, mostrado depois dos destaques (ex.: os 12 signos em Astros). */
export default function MundoConvite({ mundo, children }: { mundo: Mundo; children?: ReactNode }) {
  return (
    <main className="relative flex-grow overflow-hidden bg-bg text-ink">
      <section className="relative overflow-hidden">
        <div className="dark absolute inset-0 bg-[#060812]">
          <HeroBackground desktop={mundo.bg.desktop} mobile={mundo.bg.mobile} desktopPosition={mundo.bg.desktopPosition} />
          <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-black/70 to-transparent" />
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_38%,rgb(0_0_0/0.55),transparent_70%)]" />
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-64 bg-linear-to-b from-transparent via-bg/70 to-bg" />
        <div className="dark relative mx-auto flex min-h-[min(88svh,900px)] max-w-4xl flex-col justify-center px-5 pb-44 pt-28 text-center md:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.32em]" style={{ color: mundo.accent }}>
            {mundo.eyebrow}
          </p>
          <h1 className={`mt-5 ${mundo.fonte} text-5xl font-medium leading-[1.05] text-[#f5efe2] drop-shadow-[0_6px_30px_rgb(0_0_0/0.6)] sm:text-7xl`}>
            {mundo.titulo}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/80">{mundo.descricao}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link
              href={loginHref(mundo.href, "criar")}
              className="group inline-flex h-12 items-center gap-2 rounded-full px-7 text-[0.9375rem] font-semibold text-[#14100a] shadow-[0_10px_40px_-10px_var(--a)] transition-transform hover:-translate-y-0.5"
              style={{ background: mundo.accent, "--a": mundo.accent } as React.CSSProperties}
            >
              Criar conta e começar
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href={loginHref(mundo.href)}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-black/30 px-6 text-[0.9375rem] font-semibold text-white ring-1 ring-white/25 backdrop-blur hover:bg-black/45"
            >
              <LogIn className="h-4 w-4" />
              Já tenho conta
            </Link>
          </div>
        </div>
      </section>

      <section className="relative -mt-28 px-5 pb-20 md:px-8">
        <div className="mx-auto grid grid-cols-1 max-w-5xl gap-4 sm:grid-cols-3">
          {mundo.destaques.map((d) => (
            <div key={d.titulo} className="rounded-3xl bg-glass p-6 ring-1 ring-glass-line backdrop-blur-xl shadow-[0_30px_60px_-40px_rgb(0_0_0/0.7)]">
              <span className="flex h-11 w-11 items-center justify-center rounded-full" style={{ color: mundo.accent, background: `${mundo.accent}1f`, boxShadow: `inset 0 0 0 1px ${mundo.accent}55` }}>
                <d.icone className="h-5 w-5" strokeWidth={1.6} />
              </span>
              <p className={`${mundo.fonte} mt-4 text-xl font-semibold text-ink`}>{d.titulo}</p>
              <p className="mt-1 text-sm text-mute">{d.texto}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-xl text-center text-sm text-mute">
          Com a conta, você cria o seu perfil, faz os seus testes e adiciona os amigos para comparar os resultados.
        </p>
      </section>
      {children}
    </main>
  );
}
