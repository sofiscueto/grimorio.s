import type { Metadata } from "next";
import { cookies } from "next/headers";
import MeioApp from "@/components/meio/MeioApp";
import OfflineNotice from "@/components/OfflineNotice";
import type { SemideusResult } from "@/components/meio/SemideusTest";
import { CURRENT_COOKIE } from "@/lib/constants";
import { requireSession } from "@/lib/session";
import { getPeople, getQuizResults } from "@/lib/serverApi";

export const metadata: Metadata = { title: "Meio-Sangue" };

export default async function MeioSanguePage() {
  const { token } = await requireSession();
  const savedId = Number((await cookies()).get(CURRENT_COOKIE)?.value) || null;
  const data = await Promise.all([getPeople(token), getQuizResults<SemideusResult>("semideus", token)]).then(
    ([people, results]) => ({ people, results }),
    () => null
  );
  if (!data) return <OfflineNotice />;
  return <MeioApp people={data.people} initialResults={data.results} initialCurrentId={savedId} />;
}
