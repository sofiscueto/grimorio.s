import type { Metadata } from "next";
import { cookies } from "next/headers";
import MeioApp from "@/components/meio/MeioApp";
import MundoConvite from "@/components/MundoConvite";
import GradeDeuses from "@/components/guia/GradeDeuses";
import OfflineNotice from "@/components/OfflineNotice";
import type { SemideusResult } from "@/components/meio/SemideusTest";
import { CURRENT_COOKIE } from "@/lib/constants";
import { MUNDO_BY_KEY } from "@/lib/mundos";
import { readSession } from "@/lib/session";
import { getPeople, getQuizResults } from "@/lib/serverApi";

export const metadata: Metadata = { title: "Meio-Sangue" };

export default async function MeioSanguePage() {
  const session = await readSession();
  if (session === "offline") return <OfflineNotice />;
  if (!session)
    return (
      <MundoConvite mundo={MUNDO_BY_KEY.meio}>
        <GradeDeuses />
      </MundoConvite>
    );

  const savedId = Number((await cookies()).get(CURRENT_COOKIE)?.value) || null;
  const data = await Promise.all([getPeople(session.token), getQuizResults<SemideusResult>("semideus", session.token)]).then(
    ([people, results]) => ({ people, results }),
    () => null
  );
  if (!data) return <OfflineNotice />;
  return (
    <>
      <MeioApp people={data.people} initialResults={data.results} initialCurrentId={savedId} />
      <div className="bg-bg pt-16">
        <GradeDeuses titulo="Guia dos deuses" />
      </div>
    </>
  );
}
