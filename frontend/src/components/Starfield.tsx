// Céu estrelado de fundo: pontinhos que piscam, alguns maiores com brilho em volta,
// e estrelinhas de quatro pontas que passeiam devagar e cintilam.
// As posições vêm de um gerador com semente fixa, para o servidor e o navegador
// desenharem as mesmas estrelas (sem erro de hidratação).
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const rand = seeded(20261202);
export const STARS = Array.from({ length: 90 }, () => ({
  top: rand() * 100,
  left: rand() * 100,
  size: rand() < 0.85 ? 1.5 : 2.5,
  delay: -rand() * 4,
  duration: 3 + rand() * 4,
}));

// pontinhos que brilham mais forte, com um halo
export const BRILHOS = Array.from({ length: 14 }, () => ({
  top: rand() * 100,
  left: rand() * 100,
  delay: -rand() * 5,
  duration: 2.5 + rand() * 3,
}));

// estrelinhas de quatro pontas que se mexem
export const CINTILAS = Array.from({ length: 16 }, () => ({
  top: rand() * 100,
  left: rand() * 100,
  size: 8 + Math.round(rand() * 8),
  driftDelay: -rand() * 22,
  driftDuration: 18 + rand() * 12,
  sparkleDelay: -rand() * 3.5,
  sparkleDuration: 2.8 + rand() * 2.4,
}));

const GLOWS = [
  { top: "4%", side: "left", color: "bg-violet", delay: "0s" },
  { top: "28%", side: "right", color: "bg-violet", delay: "-6s" },
  { top: "55%", side: "left", color: "bg-violet", delay: "-10s" },
  { top: "80%", side: "right", color: "bg-violet", delay: "-3s" },
] as const;

export default function Starfield() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {GLOWS.map((g) => (
        <span
          key={g.top}
          className={`absolute h-[380px] w-[380px] sm:h-[480px] sm:w-[480px] rounded-full ${g.color} opacity-[0.10] dark:opacity-[0.16] blur-[120px] animate-float-slow motion-reduce:animate-none`}
          style={{ top: g.top, [g.side]: "-180px", animationDelay: g.delay }}
        />
      ))}
      {STARS.map((s, i) => (
        <span
          key={i}
          data-estrela
          className="absolute rounded-full bg-violet/40 dark:bg-white animate-twinkle motion-reduce:animate-none"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
      {BRILHOS.map((b, i) => (
        <span
          key={`b${i}`}
          data-estrela
          className="absolute h-[3px] w-[3px] rounded-full bg-violet-soft shadow-[0_0_6px_2px_var(--violet-soft)] dark:bg-white dark:shadow-[0_0_8px_2px_rgb(255_255_255/0.6)] animate-twinkle motion-reduce:animate-none"
          style={{
            top: `${b.top}%`,
            left: `${b.left}%`,
            animationDelay: `${b.delay}s`,
            animationDuration: `${b.duration}s`,
          }}
        />
      ))}
      {CINTILAS.map((c, i) => (
        <span
          key={`c${i}`}
          data-estrela
          className="absolute animate-drift motion-reduce:animate-none"
          style={{
            top: `${c.top}%`,
            left: `${c.left}%`,
            animationDelay: `${c.driftDelay}s`,
            animationDuration: `${c.driftDuration}s`,
          }}
        >
          <svg
            viewBox="0 0 24 24"
            width={c.size}
            height={c.size}
            className="block text-violet/60 drop-shadow-[0_0_4px_var(--violet-soft)] dark:text-[#e9dfff] animate-sparkle motion-reduce:animate-none"
            style={{ animationDelay: `${c.sparkleDelay}s`, animationDuration: `${c.sparkleDuration}s` }}
          >
            <path d="M12 0C12.9 7.6 16.4 11.1 24 12C16.4 12.9 12.9 16.4 12 24C11.1 16.4 7.6 12.9 0 12C7.6 11.1 11.1 7.6 12 0Z" fill="currentColor" />
          </svg>
        </span>
      ))}
    </div>
  );
}
