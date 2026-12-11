"use client";

import { useState } from "react";
import Image from "next/image";
import { LUNA_DISPONIVEL, LUNA_NOME } from "@/lib/luna";

/**
 * Botão da Lunar no canto inferior direito, em todas as páginas do site.
 * Enquanto ela não existe, fica apagado e só mostra o aviso de "em breve".
 */
export default function LunarBotao() {
  const [aviso, setAviso] = useState(false);
  if (LUNA_DISPONIVEL) return null; // quando a Lunar ficar pronta, este botão passa a abrir a conversa com ela

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-3 sm:bottom-6 sm:right-6" onMouseLeave={() => setAviso(false)}>
      <span
        role="status"
        className={`pointer-events-none rounded-2xl bg-surface/95 px-4 py-2.5 text-sm text-ink shadow-[0_14px_40px_-16px_rgb(0_0_0/0.45)] ring-1 ring-ink/10 backdrop-blur-xl transition-all duration-300 ${
          aviso ? "translate-x-0 opacity-100" : "translate-x-2 opacity-0"
        }`}
      >
        <strong className="font-semibold">{LUNA_NOME}</strong> <span className="text-mute">· em breve</span>
      </span>
      <button
        type="button"
        aria-label={`${LUNA_NOME}, a IA do Grimório: indisponível no momento`}
        aria-disabled="true"
        onClick={() => setAviso((a) => !a)}
        onMouseEnter={() => setAviso(true)}
        onFocus={() => setAviso(true)}
        onBlur={() => setAviso(false)}
        className="flex h-16 w-16 cursor-not-allowed items-center justify-center opacity-75 drop-shadow-[0_6px_18px_rgb(150_100_255/0.45)] transition-opacity hover:opacity-100"
      >
        <Image src="/images/lunar.webp" alt="" width={64} height={64} className="h-16 w-16" />
      </button>
    </div>
  );
}
