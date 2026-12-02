import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OfflineNotice from "@/components/OfflineNotice";
import { getSession, requireSession } from "@/lib/session";

/** Páginas do caderno: exigem login e mostram o menu com o nome de quem entrou. */
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  // Backend fora do ar não deve parecer "sessão expirada": mostra o aviso em vez de mandar para o login
  const reachable = await getSession().then(
    () => true,
    () => false
  );
  if (!reachable) return <OfflineNotice />;

  const { user } = await requireSession();
  return (
    <>
      <Header user={user} />
      {children}
      <Footer />
    </>
  );
}
