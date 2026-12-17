import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import TimesParaAprovar from "@/components/conta/TimesParaAprovar";
import OfflineNotice from "@/components/OfflineNotice";
import { loginHref } from "@/lib/constants";
import { readSession } from "@/lib/session";

export const metadata: Metadata = { title: "Times para aprovar", robots: { index: false, follow: false } };

/** Fila de aprovação dos times adicionados pelas pessoas. Só para quem cuida do site (ADMIN_USERNAMES no backend). */
export default async function TimesParaAprovarPage() {
  const session = await readSession();
  if (session === "offline") return <OfflineNotice />;
  if (!session) redirect(loginHref("/configuracoes/times"));
  if (!session.user.admin) notFound();
  return <TimesParaAprovar />;
}
