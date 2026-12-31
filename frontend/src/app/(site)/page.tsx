import Link from "next/link";
import { ArrowRight, BookOpen, Info, Users } from "lucide-react";
import Catalogo from "@/components/Catalogo";
import Capa from "@/components/inicio/Capa";
import Palco from "@/components/inicio/Palco";
import Surge from "@/components/inicio/Surge";
import Reveal from "@/components/Reveal";
import { loginHref } from "@/lib/constants";
import { capasDosUniversos, sortearInicio, universos } from "@/lib/inicio";
import { readSession } from "@/lib/session";
import { AVISO_FA } from "@/lib/testes";

const PASSOS = [
  { titulo: "Crie o seu perfil", texto: "Cada um tem a sua conta e faz os próprios testes." },
  { titulo: "Adicione os amigos", texto: "Peça amizade pelo nome de usuário. Quando aceitarem, vocês veem os resultados um do outro." },
  { titulo: "Descubram juntos", texto: "Façam os testes de cada mundo e comparem os resultados lado a lado." },
];

const BOTAO = "group inline-flex h-12 items-center gap-2 rounded-full bg-ink px-7 text-[0.9375rem] font-semibold text-bg transition-transform hover:-translate-y-0.5";
const SEGUNDO = "inline-flex h-12 items-center gap-2 rounded-full px-6 text-[0.9375rem] font-semibold text-ink ring-1 ring-ink/25 transition-colors hover:ring-ink";

/** Página inicial, aberta a todos: o nome, o palco com os universos, os outros testes e como funciona. */
export default async function Home() {
  const session = await readSession();
  const user = session && session !== "offline" ? session.user : null;
  const lista = universos();

  return (
    <main className="relative flex-grow overflow-clip text-ink">
      <Capa capas={capasDosUniversos()}>
        {user ? (
          <>
            <a href="#catalogo" className={BOTAO}>
              Escolher um teste
              <ArrowRight aria-hidden className="h-4 w-4" />
            </a>
            <Link href="/amigos" className={SEGUNDO}>
              <Users aria-hidden className="h-4 w-4" />
              Você e seus amigos
            </Link>
          </>
        ) : (
          <>
            <Link href={loginHref("/", "criar")} className={BOTAO}>
              Criar meu grimório
              <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
            <a href="#catalogo" className={SEGUNDO}>
              <BookOpen aria-hidden className="h-4 w-4" />
              Ver tudo o que tem aqui
            </a>
          </>
        )}
      </Capa>

      <Surge>
        <Palco universos={lista} inicio={sortearInicio(lista)} />
      </Surge>

      {/* sobe por cima do pé do palco, onde o tom do universo se desfaz (--esvai em Palco) */}
      <Surge semCantos className="z-10 -mt-[16rem] md:-mt-[20rem]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <Catalogo semUniversos />
        </div>
      </Surge>

      <section className="mx-auto max-w-6xl px-5 pb-16 md:px-8">
        <Reveal>
          <h2 className="font-serif text-4xl font-medium sm:text-5xl">Como funciona</h2>
        </Reveal>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {PASSOS.map((p, i) => (
            <li key={p.titulo} className="border-t border-ink/15 pt-5">
              <span className="font-serif text-3xl text-mute">{i + 1}</span>
              <h3 className="mt-2 font-serif text-2xl font-medium">{p.titulo}</h3>
              <p className="mt-1 text-mute">{p.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      <p className="relative mx-auto flex max-w-2xl items-start justify-center gap-2 px-5 pb-14 text-center text-xs text-mute">
        <Info className="mt-0.5 h-3.5 w-3.5 flex-none" />
        {AVISO_FA} Não tem relação com a Warner Bros., a Wizarding World, J.K. Rowling, Rick Riordan, a Disney ou os donos dos outros universos dos testes,
        que pertencem aos seus donos.
      </p>
    </main>
  );
}
