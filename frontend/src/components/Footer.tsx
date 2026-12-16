import { Heart } from "lucide-react";
import Wordmark from "./Wordmark";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line/60 px-5 md:px-8 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-sm text-mute sm:flex-row">
        <p className="flex items-center gap-1.5">
          <Wordmark className="text-lg text-ink" /> · feito com
          <Heart className="h-3.5 w-3.5 fill-coral text-coral" aria-label="amor" />Numerologia
        </p>
        <p>Feito por fã para fãs de livros, filmes e mundos de fantasia  ✦</p>
      </div>
    </footer>
  );
}
