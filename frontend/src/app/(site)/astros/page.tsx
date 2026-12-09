import type { Metadata } from "next";
import { cookies } from "next/headers";
import MapasApp from "@/components/MapasApp";
import MundoConvite from "@/components/MundoConvite";
import Signos from "@/components/Signos";
import GradePosicoes from "@/components/guia/GradePosicoes";
import OfflineNotice from "@/components/OfflineNotice";
import { CURRENT_COOKIE } from "@/lib/constants";
import { MUNDO_BY_KEY } from "@/lib/mundos";
import { readSession } from "@/lib/session";
import { getPeople, getReadings } from "@/lib/serverApi";

export const metadata: Metadata = { title: "Astros" };

export default async function AstrosPage() {
  const session = await readSession();
  if (session === "offline") return <OfflineNotice />;
  if (!session)
    return (
      <MundoConvite mundo={MUNDO_BY_KEY.astros}>
        <Signos />
        <GradePosicoes />
      </MundoConvite>
    );

  const savedId = Number((await cookies()).get(CURRENT_COOKIE)?.value) || null;
  const data = await Promise.all([getPeople(session.token), getReadings(session.token)]).then(
    ([people, readings]) => ({ people, readings }),
    () => null
  );
  if (!data) return <OfflineNotice />;
  return (
    <>
      <MapasApp initialPeople={data.people} initialReadings={data.readings} initialCurrentId={savedId} />
      <div id="guia" className="bg-bg pt-16">
        <Signos />
        <GradePosicoes />
      </div>
    </>
  );
}
