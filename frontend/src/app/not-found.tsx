import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { readSession } from "@/lib/session";

/** Endereço que não existe: o mapa com o lampião e o caminho de volta. */
export default async function NotFound() {
  const session = await readSession();
  return (
    <>
      <Header user={session && session !== "offline" ? session.user : null} />
      <main className="relative flex flex-grow flex-col items-center justify-center px-5 pb-20 pt-28 text-center text-ink">
        {/* fundo liso da ilustração some com a máscara */}
        <div aria-hidden className="relative h-56 w-full max-w-xl [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_72%)] sm:h-72">
          <Image src="/images/ilustracoes/mapa-perdido.webp" alt="" fill sizes="(min-width: 640px) 576px, 100vw" className="object-cover" priority />
        </div>
        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.3em] text-mute">Página não encontrada</p>
        <h1 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">Esse caminho não está no mapa</h1>
        <p className="mx-auto mt-4 max-w-md text-mute">O endereço pode ter mudado ou nunca ter existido. O lampião ilumina o caminho de volta.</p>
        <Link href="/" className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-violet px-6 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5">
          <ArrowLeft className="h-4 w-4" />
          Voltar ao início
        </Link>
      </main>
      <Footer />
    </>
  );
}
