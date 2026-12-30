import type { ComponentPropsWithoutRef } from "react";
import { SITE_NAME } from "@/lib/brand";

/** Nome do site como na abertura da página inicial: maiúsculas serifadas bem abertas (cor herdada de quem usa). */
export default function Wordmark({ className = "text-lg", ...resto }: ComponentPropsWithoutRef<"span">) {
  // o espaço depois da última letra é compensado, para o nome ficar centralizado
  return (
    <span {...resto} className={`mr-[-0.26em] font-serif font-semibold uppercase leading-none tracking-[0.26em] ${className}`}>
      {SITE_NAME}
    </span>
  );
}
