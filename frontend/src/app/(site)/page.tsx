import Link from "next/link";
import { ArrowRight, BookOpen, Info, Sparkles, UserPlus, Users } from "lucide-react";
import HeroBackground from "@/components/HeroBackground";
import Ornament, { SectionTitle } from "@/components/Ornament";
import { SITE_TAGLINE } from "@/lib/brand";
import { loginHref } from "@/lib/constants";
import { readSession } from "@/lib/session";
import { AVISO_FA } from "@/lib/testes";
import Catalogo from "@/components/Catalogo";

const PASSOS = [
  { icon: UserPlus, titulo: "Crie sua conta", texto: "O seu grimório é só seu: o que você guarda não aparece para outras contas." },
  { icon: Users, titulo: "Adicione a turma", texto: "Você, os amigos, a família. Cada pessoa ganha uma página no caderno." },
  { icon: Sparkles, titulo: "Descubram juntos", texto: "Façam os testes de cada mundo e comparem os resultados lado a lado." },
];

/** Página inicial, aberta a todos: o que tem no site (os três mundos e os testes) e o convite para criar a conta. */
export default async function Home() {
  const session = await readSession();
  const user = session && session !== "offline" ? session.user : null;
  const firstName = user?.name.trim().split(/\s+/)[0];

  return (
    <main className="sky relative flex-grow overflow-hidden text-ink">
      {/* Topo: o grimório aberto, com as páginas virando estrelas (neutro, sem nenhum universo específico) */}
      <section className="relative overflow-hidden">
        <div className="dark absolute inset-0 bg-[#0b0614]">
          {/* ancorada embaixo: em telas largas o recorte corta o céu, nunca o livro */}
          <HeroBackground desktop="/images/home-bg.webp" mobile="/images/home-bg-mobile.webp" desktopPosition="object-bottom" mobilePosition="object-bottom" />
          <div aria-hidden className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-black/60 to-transparent" />
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_38%,rgb(11_6_20/0.45),transparent_75%)]" />
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-bg" />
        {/* o texto fica no céu escuro, acima do livro */}
        <div className="dark relative mx-auto flex min-h-[min(94svh,980px)] max-w-4xl flex-col items-center justify-center px-5 pb-[clamp(15rem,36svh,24rem)] pt-28 text-center md:px-8">
          <Ornament className="text-[#c9b2ff]" width={60} />
          <h1 className="mt-6 font-serif text-5xl font-medium leading-[1.02] text-white drop-shadow-[0_6px_30px_rgb(0_0_0/0.6)] sm:text-7xl">
            {SITE_TAGLINE.replace(/ mundo$/, "")} <em className="text-[#c9b2ff]">mundo</em>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/80">
            Signo, casa de Hogwarts, parente divino, elemento, tipo de personalidade e muito mais. Descubra quem você e seus amigos são em cada
            universo e compare tudo num lugar só.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            {user ? (
              <a
                href="#catalogo"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#b79bff] px-7 text-[15px] font-semibold text-[#160b2c] transition-transform hover:-translate-y-0.5"
              >
                {firstName ? `Que bom te ver, ${firstName}` : "Escolha um teste"}
                <ArrowRight className="h-4 w-4" />
              </a>
            ) : (
              <>
                <Link
                  href={loginHref("/", "criar")}
                  className="group inline-flex h-12 items-center gap-2 rounded-full bg-[#b79bff] px-7 text-[15px] font-semibold text-[#160b2c] shadow-[0_10px_40px_-10px_rgb(183_155_255/0.7)] transition-transform hover:-translate-y-0.5"
                >
                  Criar meu grimório
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a href="#catalogo" className="inline-flex h-12 items-center gap-2 rounded-full bg-black/30 px-6 text-[15px] font-semibold text-white ring-1 ring-white/25 backdrop-blur hover:bg-black/45">
                  <BookOpen className="h-4 w-4" />
                  Ver tudo o que tem aqui
                </a>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Tudo o que tem no site: os mundos e os testes juntos, em Universos e Personalidade */}
      <section id="catalogo" className="relative px-5 pb-20 md:px-8">
        <div className="mx-auto max-w-6xl">
          <Catalogo />
        </div>
      </section>

      {/* Como funciona */}
      <section className="relative px-5 pb-16 md:px-8">
        <div className="mx-auto max-w-5xl">
          <SectionTitle title="Como funciona" />
          <ol className="grid gap-4 sm:grid-cols-3">
            {PASSOS.map((p, i) => (
              <li key={p.titulo} className="rounded-3xl bg-glass p-6 ring-1 ring-glass-line backdrop-blur-xl">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-violet/15 text-violet">
                  <p.icon className="h-5 w-5" />
                </span>
                <p className="mt-4 font-serif text-2xl text-ink">
                  <span className="text-mute">{i + 1}.</span> {p.titulo}
                </p>
                <p className="mt-1 text-sm text-mute">{p.texto}</p>
              </li>
            ))}
          </ol>
          {!user && (
            <div className="mt-8 flex justify-center">
              <Link
                href={loginHref("/", "criar")}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-violet px-7 text-[15px] font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                Criar meu grimório
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      <p className="relative mx-auto flex max-w-2xl items-start justify-center gap-2 px-5 pb-14 text-center text-xs text-mute">
        <Info className="mt-0.5 h-3.5 w-3.5 flex-none" />
        {AVISO_FA} Não tem relação com a Warner Bros., a Wizarding World, J.K. Rowling, Rick Riordan, a Disney ou os donos dos outros universos dos testes,
        que pertencem aos seus donos.
      </p>
    </main>
  );
}
