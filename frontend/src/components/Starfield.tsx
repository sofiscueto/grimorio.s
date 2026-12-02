// Céu estrelado de fundo. As posições vêm de um gerador com semente fixa,
// para o servidor e o navegador desenharem as mesmas estrelas (sem erro de hidratação).
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const rand = seeded(20261202);
const STARS = Array.from({ length: 90 }, () => ({
  top: rand() * 100,
  left: rand() * 100,
  size: rand() < 0.85 ? 1.5 : 2.5,
  delay: -rand() * 4,
  duration: 3 + rand() * 4,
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
    </div>
  );
}
