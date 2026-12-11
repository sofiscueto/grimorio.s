import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AmigosApp from "@/components/amigos/AmigosApp";
import OfflineNotice from "@/components/OfflineNotice";
import { loginHref } from "@/lib/constants";
import { readSession } from "@/lib/session";
import { getFriends, getPeople } from "@/lib/serverApi";

export const metadata: Metadata = { title: "Amigos" };

/** Você, as pessoas da sua conta e os amigos (pedidos de amizade incluídos). Só para quem entrou. */
export default async function AmigosPage() {
  const session = await readSession();
  if (session === "offline") return <OfflineNotice />;
  if (!session) redirect(loginHref("/amigos"));

  const data = await Promise.all([getPeople(session.token), getFriends(session.token)]).then(
    ([people, amizades]) => ({ people, amizades }),
    () => null
  );
  if (!data) return <OfflineNotice />;
  return <AmigosApp user={session.user} initialPeople={data.people} initialAmizades={data.amizades} />;
}
