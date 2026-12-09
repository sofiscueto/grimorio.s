import type { Metadata } from "next";
import { cookies } from "next/headers";
import GradeHogwarts from "@/components/guia/GradeHogwarts";
import HogwartsApp from "@/components/hogwarts/HogwartsApp";
import MundoConvite from "@/components/MundoConvite";
import OfflineNotice from "@/components/OfflineNotice";
import { CURRENT_COOKIE } from "@/lib/constants";
import { MUNDO_BY_KEY } from "@/lib/mundos";
import { readSession } from "@/lib/session";
import { getPeople, getQuizResults } from "@/lib/serverApi";
import type { HogwartsResult } from "@/lib/hogwarts";

export const metadata: Metadata = { title: "Hogwarts" };

export default async function HogwartsPage() {
  const session = await readSession();
  if (session === "offline") return <OfflineNotice />;
  if (!session) return (
      <MundoConvite mundo={MUNDO_BY_KEY.hogwarts}>
        <GradeHogwarts titulo="O que tem em Hogwarts" />
      </MundoConvite>
    );

  const savedId = Number((await cookies()).get(CURRENT_COOKIE)?.value) || null;
  const data = await Promise.all([getPeople(session.token), getQuizResults<HogwartsResult>("hogwarts", session.token)]).then(
    ([people, results]) => ({ people, results }),
    () => null
  );
  if (!data) return <OfflineNotice />;
  return (
    <>
      <HogwartsApp people={data.people} initialResults={data.results} initialCurrentId={savedId} />
      <div id="guia" className="bg-bg pt-16">
        <GradeHogwarts />
      </div>
    </>
  );
}
