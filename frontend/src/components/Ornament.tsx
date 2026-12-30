/** Divisor fino com estrela no meio (— ✦ —), usado acima dos títulos nos três mundos. Usa a cor do texto (currentColor). */
export default function Ornament({ className = "", width = 120 }: { className?: string; width?: number }) {
  return (
    <svg viewBox="0 0 240 20" width={width * 2} height="20" className={`mx-auto block ${className}`} aria-hidden>
      <line x1="0" y1="10" x2="96" y2="10" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1" />
      <circle cx="102" cy="10" r="1.6" fill="currentColor" />
      <path d="M120 1 L122.6 7.4 L129 10 L122.6 12.6 L120 19 L117.4 12.6 L111 10 L117.4 7.4 Z" fill="currentColor" />
      <circle cx="138" cy="10" r="1.6" fill="currentColor" />
      <line x1="144" y1="10" x2="240" y2="10" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1" />
    </svg>
  );
}

/** Cada letra numa caixa, para surgirem uma a uma com a rolagem quando estão dentro de um <Reveal> (.letra em globals.css). */
export function Letras({ texto }: { texto: string }) {
  const palavras = texto.split(" ");
  return (
    <>
      <span className="sr-only">{texto}</span>
      <span aria-hidden>
        {palavras.map((p, i) => {
          const antes = palavras.slice(0, i).join(" ").length;
          return (
            <span key={i}>
              {i > 0 && " "}
              <span className="inline-block whitespace-nowrap">
                {Array.from(p).map((l, k) => (
                  <span key={k} className="letra inline-block" style={{ "--i": antes + k } as React.CSSProperties}>
                    {l}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </>
  );
}

/** Título de seção no estilo editorial: ✦ com linhas dos lados + título + subtítulo. */
export function SectionTitle({
  title,
  subtitle,
  titleClass = "font-serif text-4xl sm:text-5xl",
  accentClass = "text-violet",
}: {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  titleClass?: string;
  accentClass?: string;
}) {
  return (
    <div className="mb-10 text-center">
      <div className="flex items-center justify-center gap-3 sm:gap-4">
        <span className={`h-px w-8 flex-none sm:w-16 md:w-28 bg-linear-to-r from-transparent to-current opacity-60 ${accentClass}`} />
        <h2 className={`${titleClass} min-w-0 text-ink`}>{typeof title === "string" ? <Letras texto={title} /> : title}</h2>
        <span className={`h-px w-8 flex-none sm:w-16 md:w-28 bg-linear-to-l from-transparent to-current opacity-60 ${accentClass}`} />
      </div>
      {subtitle && <p className="mx-auto mt-3 max-w-xl text-mute">{subtitle}</p>}
    </div>
  );
}
