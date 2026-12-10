import Image from "next/image";
import Link from "next/link";
import { UserPlus } from "lucide-react";

/** Caderno sem ninguém: as pessoas são adicionadas na aba Astros. Usado por todos os mundos e testes. */
export default function EmptyCaderno() {
  return (
    <div className="mx-auto max-w-md rounded-3xl bg-glass p-8 text-center ring-1 ring-glass-line backdrop-blur-xl">
      <div aria-hidden className="relative mx-auto -mt-2 mb-2 h-40 w-40 [mask-image:radial-gradient(circle,black_45%,transparent_70%)]">
        <Image src="/images/ilustracoes/caderno-vazio.webp" alt="" fill sizes="160px" className="object-cover" />
      </div>
      <p className="font-serif text-2xl text-ink">Seu caderno ainda está vazio</p>
      <p className="mt-2 text-sm text-mute">Adicione você e a turma na aba Astros. Depois é só voltar aqui e fazer o teste de cada um.</p>
      <Link href="/astros" className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-violet px-5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5">
        <UserPlus className="h-4 w-4" />
        Adicionar pessoas
      </Link>
    </div>
  );
}
