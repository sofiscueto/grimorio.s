import type { Metadata } from "next";
import { redirect } from "next/navigation";
import ConfiguracoesApp from "@/components/conta/ConfiguracoesApp";
import OfflineNotice from "@/components/OfflineNotice";
import { loginHref } from "@/lib/constants";
import { readSession } from "@/lib/session";
import { getPeople } from "@/lib/serverApi";

export const metadata: Metadata = { title: "Configurações", robots: { index: false, follow: false } };

/** Configurações da conta: foto, nome, @, os seus dados, avisos por e-mail e senha. Só para quem entrou. */
export default async function ConfiguracoesPage() {
  const session = await readSession();
  if (session === "offline") return <OfflineNotice />;
  if (!session) redirect(loginHref("/configuracoes"));

  const people = await getPeople(session.token).catch(() => null);
  if (!people) return <OfflineNotice />;
  const eu = people.find((p) => p.owner === "me" && p.is_self) ?? null;
  return <ConfiguracoesApp user={session.user} eu={eu} />;
}
