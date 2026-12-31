import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Figtree, Noto_Sans_Symbols, Noto_Sans_Symbols_2 } from "next/font/google";
import "./globals.css";
import MotionRoot from "@/components/MotionRoot";
import FeedbackProvider from "@/components/Feedback";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "@/lib/brand";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], display: "swap" });
const symbols1 = Noto_Sans_Symbols({ variable: "--font-symbols-1", subsets: ["symbols"], display: "swap" });
const symbols2 = Noto_Sans_Symbols_2({ variable: "--font-symbols-2", weight: "400", subsets: ["symbols"], display: "swap" });
// Serifada editorial (Astros e Hogwarts) e inscrição grega (Meio-Sangue)
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});
const cinzel = Cinzel({ variable: "--font-cinzel", subsets: ["latin"], display: "swap" });

// Aplica o tema antes da primeira pintura para não piscar (mesmo padrão da Locadora). Sem escolha salva, começa escuro.
const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light')document.documentElement.classList.add('dark')}catch(e){document.documentElement.classList.add('dark')}})()`;

// Endereço público do site: a prévia do link (WhatsApp etc.) precisa do endereço completo da imagem.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
  title: { default: `${SITE_NAME} · ${SITE_TAGLINE}`, template: `%s · ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  robots: { index: false, follow: false },
  // a imagem vem de app/opengraph-image.tsx (desenhada por código, como a capa da página inicial)
  openGraph: { siteName: SITE_NAME, locale: "pt_BR", type: "website", title: `${SITE_NAME} · ${SITE_TAGLINE}`, description: SITE_DESCRIPTION },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f1fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0614" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${figtree.variable} ${cormorant.variable} ${symbols1.variable} ${symbols2.variable} ${cinzel.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <MotionRoot>
          <FeedbackProvider>{children}</FeedbackProvider>
        </MotionRoot>
      </body>
    </html>
  );
}
