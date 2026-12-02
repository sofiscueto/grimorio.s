import type { Metadata } from "next";
import { cookies } from "next/headers";
import HogwartsApp from "@/components/hogwarts/HogwartsApp";
import OfflineNotice from "@/components/OfflineNotice";
import { CURRENT_COOKIE } from "@/lib/constants";
import { requireSession } from "@/lib/session";
import { getPeople, getQuizResults } from "@/lib/serverApi";
import type { HogwartsResult } from "@/lib/hogwarts";

export const metadata: Metadata = { title: "Hogwarts" };

export default async function HogwartsPage() {
  const { token } = await requireSession();
  const savedId = Number((await cookies()).get(CURRENT_COOKIE)?.value) || null;
  const data = await Promise.all([getPeople(token), getQuizResults<HogwartsResult>("hogwarts", token)]).then(
    ([people, results]) => ({ people, results }),
    () => null
  );
  if (!data) return <OfflineNotice />;
  return <HogwartsApp people={data.people} initialResults={data.results} initialCurrentId={savedId} />;
}
