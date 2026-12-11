import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LunarBotao from "@/components/LunarBotao";
import LunarSecao from "@/components/LunarSecao";
import { readSession } from "@/lib/session";

/**
 * Páginas do site: abertas a visitantes. Quem entrou vê o menu da conta; quem não entrou, o botão "Entrar".
 * Cada página decide o que mostrar para cada um (a apresentação do mundo ou o caderno).
 */
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const session = await readSession();
  return (
    <>
      <Header user={session && session !== "offline" ? session.user : null} />
      {children}
      <LunarSecao />
      <Footer />
      <LunarBotao />
    </>
  );
}
