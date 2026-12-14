import Link from "next/link";
import { ArrowRight, BookOpen, Info, Sparkles, UserPlus, Users } from "lucide-react";
import Ornament, { SectionTitle } from "@/components/Ornament";
import { SITE_TAGLINE } from "@/lib/brand";
import { loginHref } from "@/lib/constants";
import { readSession } from "@/lib/session";
import { AVISO_FA } from "@/lib/testes";
import Catalogo from "@/components/Catalogo";
import Starfield from "@/components/Starfield";
import WaveText from "@/components/WaveText";
import Reveal from "@/components/Reveal";

const PASSOS = [
  { icon: UserPlus, titulo: "Crie o seu perfil", texto: "Cada um tem a sua conta e faz os próprios testes." },
  { icon: Users, titulo: "Adicione os amigos", texto: "Peça amizade pelo nome de usuário. Quando aceitarem, vocês veem os resultados um do outro." },
  { icon: Sparkles, titulo: "Descubram juntos", texto: "Façam os testes de cada mundo e comparem os resultados lado a lado." },
];

/** Página inicial, aberta a todos: o que tem no site (os três mundos e os testes) e o convite para criar a conta. */
export default async function Home() {
  const session = await readSession();
  const user = session && session !== "offline" ? session.user : null;

  return (
    <main className="sky relative flex-grow overflow-hidden text-ink">
      <Starfield />
      {/* Topo: sem imagem, sobre o mesmo céu (.sky) do resto da página, no tema claro ou escuro */}
      <section className="relative">
        <Reveal className="relative mx-auto flex min-h-[min(80svh,820px)] max-w-4xl flex-col items-center justify-center px-5 pb-24 pt-28 text-center md:px-8">
          <Ornament className="text-violet-soft" width={60} />
          <h1 className="mt-6 font-serif text-5xl font-medium leading-[1.02] text-ink sm:text-7xl">
            <WaveText trechos={[{ texto: SITE_TAGLINE.replace(/ mundo$/, "") }, { texto: "mundo", className: "italic text-violet" }]} />
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-mute">
            Signo, casa de Hogwarts, parente divino, elemento, tipo de personalidade e muito mais. Descubra quem você e seus amigos são em cada
            universo e compare tudo num lugar só.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            {user ? (
              <>
                <a
                  href="#catalogo"
                  className="group inline-flex h-12 items-center gap-2 rounded-full bg-[#b79bff] px-7 text-[0.9375rem] font-semibold text-[#160b2c] transition-transform hover:-translate-y-0.5"
                >
                  Escolher um teste
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link href="/amigos" className="inline-flex h-12 items-center gap-2 rounded-full bg-glass px-6 text-[0.9375rem] font-semibold text-ink ring-1 ring-glass-line backdrop-blur-xl hover:ring-violet-soft">
                  <Users className="h-4 w-4" />
                  Você e seus amigos
                </Link>
              </>
            ) : (
              <>
                <Link
                  href={loginHref("/", "criar")}
                  className="group inline-flex h-12 items-center gap-2 rounded-full bg-[#b79bff] px-7 text-[0.9375rem] font-semibold text-[#160b2c] shadow-[0_10px_40px_-10px_rgb(183_155_255/0.7)] transition-transform hover:-translate-y-0.5"
                >
                  Criar meu grimório
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a href="#catalogo" className="inline-flex h-12 items-center gap-2 rounded-full bg-glass px-6 text-[0.9375rem] font-semibold text-ink ring-1 ring-glass-line backdrop-blur-xl hover:ring-violet-soft">
                  <BookOpen className="h-4 w-4" />
                  Ver tudo o que tem aqui
                </a>
              </>
            )}
          </div>
        </Reveal>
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
          <Reveal>
            <SectionTitle title="Como funciona" />
          </Reveal>
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {PASSOS.map((p, i) => (
              <li key={p.titulo}>
                <Reveal atraso={i * 90} className="h-full rounded-3xl bg-glass p-6 ring-1 ring-glass-line backdrop-blur-xl">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-violet/15 text-violet">
                  <p.icon className="h-5 w-5" />
                </span>
                <p className="mt-4 font-serif text-2xl text-ink">
                  <span className="text-mute">{i + 1}.</span> {p.titulo}
                </p>
                <p className="mt-1 text-sm text-mute">{p.texto}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          {!user && (
            <Reveal className="mt-8 flex justify-center">
              <Link
                href={loginHref("/", "criar")}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-violet px-7 text-[0.9375rem] font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                Criar meu grimório
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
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
