import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "../../entrar/AuthView";
import { pararAvisos } from "./actions";

export const metadata: Metadata = {
  title: "Parar de receber e-mails",
  referrer: "no-referrer",
  robots: { index: false, follow: false },
};

const BOTAO =
  "mt-6 inline-flex h-12 items-center justify-center rounded-full bg-[#b79bff] px-6 text-[0.9375rem] font-semibold text-[#160b2c] transition-colors hover:bg-[#cbb6ff] cursor-pointer";

/**
 * Link "parar de receber" dos e-mails de aviso: /email/parar?u=<conta>&t=<assinatura>.
 * Só desliga depois do clique no botão (programas de e-mail abrem os links sozinhos para conferir, e isso não pode
 * desligar nada). Depois volta para cá com ?feito, ?invalido ou ?erro.
 */
export default async function PararPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const q = await searchParams;
  const u = typeof q.u === "string" && /^\d{1,10}$/.test(q.u) ? q.u : "";
  const t = typeof q.t === "string" && /^[A-Za-z0-9_-]{32}$/.test(q.t) ? q.t : "";

  let titulo: string;
  let texto: string;
  let conteudo: React.ReactNode;

  if (q.feito) {
    titulo = "Pronto, sem mais avisos";
    texto = "Você não vai mais receber e-mails de pedidos de amizade nem de resultados dos amigos. Dá para ligar de novo em Configurações, quando quiser.";
    conteudo = (
      <Link href="/configuracoes#avisos" className={BOTAO}>
        Ir para Configurações
      </Link>
    );
  } else if (q.invalido || (!q.erro && (!u || !t))) {
    titulo = "Esse link não é válido";
    texto = "Pode ter sido cortado no caminho. Entre no Grimório e desligue os avisos em Configurações.";
    conteudo = (
      <Link href="/configuracoes#avisos" className={BOTAO}>
        Ir para Configurações
      </Link>
    );
  } else if (q.erro) {
    titulo = "Não deu certo agora";
    texto = "O servidor não respondeu. Abra o link do e-mail de novo daqui a pouco.";
    conteudo = null;
  } else {
    titulo = "Parar de receber avisos?";
    texto = "São os e-mails de pedido de amizade, de amizade aceita e de quando um amigo faz um teste que você também fez. O e-mail de senha nova continua chegando.";
    conteudo = (
      <form action={pararAvisos}>
        <input type="hidden" name="u" value={u} />
        <input type="hidden" name="t" value={t} />
        <button type="submit" className={BOTAO}>
          Parar de receber
        </button>
      </form>
    );
  }

  return (
    <AuthShell>
      <div className="text-center">
        <h2 className="font-serif text-2xl text-white">{titulo}</h2>
        <p className="mt-2 text-sm text-white/70">{texto}</p>
        {conteudo}
      </div>
    </AuthShell>
  );
}
