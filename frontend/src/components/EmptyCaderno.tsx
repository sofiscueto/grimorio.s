import Image from "next/image";
import Link from "next/link";
import { UserPlus } from "lucide-react";

/** Conta sem ninguém: crie a sua pessoa (e, se quiser, outras) na página Amigos. Usado por todos os mundos e testes. */
export default function EmptyCaderno() {
  return (
    <div className="mx-auto max-w-md rounded-3xl bg-glass p-8 text-center ring-1 ring-glass-line backdrop-blur-xl">
      <div aria-hidden className="relative mx-auto -mt-2 mb-2 h-40 w-40 [mask-image:radial-gradient(circle,black_45%,transparent_70%)]">
        <Image src="/images/ilustracoes/caderno-vazio.webp" alt="" fill sizes="160px" className="object-cover" />
      </div>
      <p className="font-serif text-2xl text-ink">Falta o seu perfil</p>
      <p className="mt-2 text-sm text-mute">Crie a sua pessoa em Amigos. Depois é só voltar aqui e fazer o seu teste.</p>
      <Link href="/amigos" className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-violet px-5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5">
        <UserPlus className="h-4 w-4" />
        Criar o meu perfil
      </Link>
    </div>
  );
}
