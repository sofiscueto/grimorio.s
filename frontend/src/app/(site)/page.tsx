import { cookies } from "next/headers";
import MapasApp from "@/components/MapasApp";
import OfflineNotice from "@/components/OfflineNotice";
import { CURRENT_COOKIE } from "@/lib/constants";
import { requireSession } from "@/lib/session";
import { getPeople, getReadings } from "@/lib/serverApi";

export default async function Home() {
  const { token } = await requireSession();
  const savedId = Number((await cookies()).get(CURRENT_COOKIE)?.value) || null;
  const data = await Promise.all([getPeople(token), getReadings(token)]).then(
    ([people, readings]) => ({ people, readings }),
    () => null
  );
  if (!data) return <OfflineNotice />;
  return <MapasApp initialPeople={data.people} initialReadings={data.readings} initialCurrentId={savedId} />;
}
