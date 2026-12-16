import type { Metadata } from "next";
import Link from "next/link";
import { BACKEND_URL } from "@/lib/constants";
import { AuthShell, NovaSenhaForm } from "../AuthView";

export const metadata: Metadata = {
  title: "Senha nova",
  // o token vai no endereço: não passa adiante para outros sites nem entra em buscadores
  referrer: "no-referrer",
  robots: { index: false, follow: false },
};

const TOKEN = /^[A-Za-z0-9_-]{43}$/;

/** Confere no backend se o link ainda vale (expira em 1 hora e serve uma vez só). */
async function linkValido(token: string): Promise<boolean | null> {
  if (!TOKEN.test(token)) return false;
  try {
    const res = await fetch(`${BACKEND_URL}/auth/reset/${token}`, { cache: "no-store" });
    if (!res.ok) return null;
    return Boolean((await res.json()).data?.valido);
  } catch {
    return null;
  }
}

/** Página do link "Escolher uma senha nova" do e-mail: /entrar/nova-senha?token=... */
export default async function NovaSenhaPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const raw = (await searchParams).token;
  const token = typeof raw === "string" ? raw : "";
  const valido = await linkValido(token);

  return (
    <AuthShell>
      {valido ? (
        <NovaSenhaForm token={token} />
      ) : (
        <div className="text-center">
          <h2 className="font-serif text-2xl text-white">{valido === null ? "Não consegui conferir o link" : "Esse link não vale mais"}</h2>
          <p className="mt-2 text-sm text-white/70">
            {valido === null
              ? "O servidor não respondeu agora. Tente abrir o link de novo daqui a pouco."
              : "O link de senha nova expira em 1 hora e só funciona uma vez. Peça um novo e use o e-mail mais recente."}
          </p>
          <Link
            href="/entrar?modo=esqueci"
            className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-[#b79bff] px-6 text-[0.9375rem] font-semibold text-[#160b2c] transition-colors hover:bg-[#cbb6ff]"
          >
            Pedir um link novo
          </Link>
        </div>
      )}
    </AuthShell>
  );
}
