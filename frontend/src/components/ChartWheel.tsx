"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { Person } from "@/types";
import {
  ELEMENTS,
  POINTS,
  SIGN_GLYPHS,
  SIGNS,
  elementOf,
  formatPlacement,
  hasPlacement,
  longitude,
  type PointKey,
} from "@/lib/astro";

const C = 200;
const R_OUT = 194;
const R_SIGN = 156;
const R_INNER = 92;

const FILL: Record<(typeof ELEMENTS)[number], string> = {
  fogo: "fill-fogo",
  terra: "fill-terra",
  ar: "fill-ar",
  agua: "fill-agua",
};

/** Aspectos desenhados no miolo da roda: ângulo, folga (orbe) e se é harmonioso. */
const ASPECTS = [
  { angle: 60, orb: 4, soft: true },
  { angle: 90, orb: 6, soft: false },
  { angle: 120, orb: 6, soft: true },
  { angle: 180, orb: 6, soft: false },
];
const ASPECT_POINTS: PointKey[] = ["sol", "lua", "mercurio", "venus", "marte", "jupiter", "saturno", "urano", "netuno", "plutao"];

export default function ChartWheel({ person }: { person: Person }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<PointKey | null>(null);
  const pl = person.placements;
  const a0 = longitude(pl.asc) ?? 0;

  // Ascendente sempre à esquerda, como nos mapas tradicionais; o zodíaco corre no sentido anti-horário.
  const xy = (l: number, r: number) => {
    const t = ((180 + l - a0) * Math.PI) / 180;
    return [+(C + r * Math.cos(t)).toFixed(2), +(C - r * Math.sin(t)).toFixed(2)] as const;
  };

  const arc = (from: number, to: number, r1: number, r2: number) => {
    const [x1, y1] = xy(from, r1);
    const [x2, y2] = xy(to, r1);
    const [x3, y3] = xy(to, r2);
    const [x4, y4] = xy(from, r2);
    // Ângulos crescem no sentido anti-horário na tela → sweep 0 no arco externo
    return `M${x1} ${y1} A${r1} ${r1} 0 0 0 ${x2} ${y2} L${x3} ${y3} A${r2} ${r2} 0 0 1 ${x4} ${y4}Z`;
  };

  const planets = POINTS.filter((p) => p.key !== "asc" && p.key !== "mc")
    .map((p) => ({ ...p, l: longitude(pl[p.key]) }))
    .filter((p): p is typeof p & { l: number } => p.l != null)
    .sort((a, b) => a.l - b.l);

  // Planetas muito próximos sobem de "andar" para não ficarem um em cima do outro
  const levels = planets.reduce<number[]>((acc, p, i) => {
    const close = i > 0 && p.l - planets[i - 1].l < 9;
    acc.push(close ? (acc[i - 1] + 1) % 3 : 0);
    return acc;
  }, []);
  const placed = planets.map((p, i) => ({ ...p, r: 136 - levels[i] * 18 }));

  const aspectLines: { a: PointKey; b: PointKey; soft: boolean; la: number; lb: number }[] = [];
  const aspectSource = planets.filter((p) => ASPECT_POINTS.includes(p.key));
  for (let i = 0; i < aspectSource.length; i++) {
    for (let j = i + 1; j < aspectSource.length; j++) {
      const A = aspectSource[i];
      const B = aspectSource[j];
      let d = Math.abs(A.l - B.l);
      if (d > 180) d = 360 - d;
      const hit = ASPECTS.find((x) => Math.abs(d - x.angle) <= x.orb);
      if (hit) aspectLines.push({ a: A.key, b: B.key, soft: hit.soft, la: A.l, lb: B.l });
    }
  }

  const activePoint = active ? POINTS.find((p) => p.key === active) : null;
  const activePlacement = active ? pl[active] : undefined;
  const sun = pl.sol;
  const mcL = longitude(pl.mc);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[480px]">
      {/* Halo atrás da roda */}
      <div aria-hidden className="absolute inset-[8%] rounded-full bg-violet/25 dark:bg-violet/30 blur-3xl" />
      {/* Anel decorativo girando devagar */}
      <div
        aria-hidden
        className="absolute -inset-[3%] rounded-full border border-dashed border-violet/25 animate-spin-slower motion-reduce:animate-none"
      />

      <motion.div
        key={person.id}
        initial={reduce ? false : { rotate: -24, opacity: 0, scale: 0.94 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-full w-full"
      >
        <svg viewBox="0 0 400 400" role="img" aria-label={`Roda do mapa astral de ${person.name}`} className="h-full w-full overflow-visible">
          <circle cx={C} cy={C} r={R_OUT} className="fill-surface stroke-line" strokeWidth={2} />

          {/* Faixas dos signos, coloridas pelo elemento */}
          {SIGNS.map((name, i) => {
            const el = elementOf(i);
            const [gx, gy] = xy(i * 30 + 15, 175);
            const [lx1, ly1] = xy(i * 30, R_OUT);
            const [lx2, ly2] = xy(i * 30, R_SIGN);
            return (
              <g key={name}>
                <path d={arc(i * 30, i * 30 + 30, R_OUT, R_SIGN)} className={`${FILL[el]} opacity-[0.09] dark:opacity-[0.13]`} />
                <line x1={lx1} y1={ly1} x2={lx2} y2={ly2} className="stroke-line" />
                <text x={gx} y={gy} textAnchor="middle" dominantBaseline="central" fontSize={18} className={`sym ${FILL[el]}`}>
                  <title>{name}</title>
                  {SIGN_GLYPHS[i]}
                </text>
              </g>
            );
          })}

          {/* Marcas de grau */}
          {Array.from({ length: 72 }, (_, i) => {
            const [x1, y1] = xy(i * 5, R_SIGN);
            const [x2, y2] = xy(i * 5, R_SIGN + (i % 2 ? 3 : 5));
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-mute/40" />;
          })}

          <circle cx={C} cy={C} r={R_SIGN} className="fill-none stroke-line" />
          <circle cx={C} cy={C} r={R_INNER} className="fill-surface-2/70 stroke-line" />

          {/* Aspectos */}
          {aspectLines.map((asp) => {
            const [x1, y1] = xy(asp.la, R_INNER - 4);
            const [x2, y2] = xy(asp.lb, R_INNER - 4);
            const lit = active && (asp.a === active || asp.b === active);
            return (
              <line
                key={`${asp.a}-${asp.b}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                strokeWidth={lit ? 1.8 : 1}
                className={`${asp.soft ? "stroke-agua" : "stroke-coral"} transition-opacity duration-300 ${
                  active ? (lit ? "opacity-90" : "opacity-10") : "opacity-45"
                }`}
              />
            );
          })}

          {/* Eixo Ascendente–Descendente e Meio do Céu */}
          {hasPlacement(pl.asc) && (
            <g>
              <line {...lineProps(xy(a0, R_SIGN), xy(a0 + 180, R_SIGN))} className="stroke-coral" strokeWidth={2} />
              <AxisLabel at={xy(a0, R_INNER + 10)} label="AC" className="fill-coral" />
            </g>
          )}
          {mcL != null && (
            <g>
              <line {...lineProps(xy(mcL, R_SIGN), xy(mcL + 180, R_SIGN))} className="stroke-violet" strokeWidth={1.5} strokeDasharray="4 4" />
              <AxisLabel at={xy(mcL, R_INNER + 10)} label="MC" className="fill-violet" />
            </g>
          )}

          {/* Planetas */}
          {placed.map((p, i) => {
            const [tx1, ty1] = xy(p.l, R_SIGN);
            const [tx2, ty2] = xy(p.l, R_SIGN - 7);
            const [x, y] = xy(p.l, p.r);
            const isActive = active === p.key;
            const place = pl[p.key]!;
            return (
              <motion.g
                key={p.key}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 + i * 0.04, duration: 0.4 }}
                tabIndex={0}
                role="button"
                aria-label={`${p.label} em ${formatPlacement(place)}${place.retrograde ? ", retrógrado" : ""}`}
                onMouseEnter={() => setActive(p.key)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(p.key)}
                onBlur={() => setActive(null)}
                onClick={() => setActive(isActive ? null : p.key)}
                className="cursor-pointer outline-none"
              >
                <line x1={tx1} y1={ty1} x2={tx2} y2={ty2} className="stroke-ink" strokeWidth={1.5} />
                <circle
                  cx={x}
                  cy={y}
                  r={isActive ? 13 : 11}
                  className={`transition-all duration-200 ${isActive ? "fill-violet stroke-violet" : "fill-surface stroke-line"}`}
                  strokeWidth={1.2}
                />
                <text
                  x={x}
                  y={y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={14}
                  className={`sym pointer-events-none ${isActive ? "fill-white" : "fill-ink"}`}
                >
                  {p.glyph}
                </text>
                {place.retrograde && (
                  <text x={x + 10} y={y - 9} fontSize={8} fontWeight={700} className="fill-coral pointer-events-none">
                    R
                  </text>
                )}
              </motion.g>
            );
          })}

          {/* Centro: planeta em foco, ou o Sol da pessoa */}
          <circle cx={C} cy={C} r={36} className="fill-surface stroke-line" />
          {activePoint && hasPlacement(activePlacement) ? (
            <g className="pointer-events-none">
              <text x={C} y={C - 10} textAnchor="middle" dominantBaseline="central" fontSize={18} className="sym fill-violet">
                {activePoint.glyph}
              </text>
              <text x={C} y={C + 8} textAnchor="middle" fontSize={8.5} fontWeight={700} className="fill-ink">
                {activePoint.label}
              </text>
              <text x={C} y={C + 19} textAnchor="middle" fontSize={8} className="fill-mute">
                {formatPlacement(activePlacement)}
              </text>
            </g>
          ) : hasPlacement(sun) ? (
            <g className="pointer-events-none">
              <text x={C} y={C - 6} textAnchor="middle" dominantBaseline="central" fontSize={26} className={`sym ${FILL[elementOf(sun.sign)]}`}>
                {SIGN_GLYPHS[sun.sign]}
              </text>
              <text x={C} y={C + 18} textAnchor="middle" fontSize={8} className="fill-mute">
                Sol em {SIGNS[sun.sign]}
              </text>
            </g>
          ) : (
            <text x={C} y={C} textAnchor="middle" dominantBaseline="central" fontSize={22} className="sym fill-mute">
              ✦
            </text>
          )}
        </svg>
      </motion.div>
    </div>
  );
}

function lineProps([x1, y1]: readonly [number, number], [x2, y2]: readonly [number, number]) {
  return { x1, y1, x2, y2 };
}

function AxisLabel({ at: [x, y], label, className }: { at: readonly [number, number]; label: string; className: string }) {
  return (
    <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize={10} fontWeight={700} className={`pointer-events-none ${className}`}>
      {label}
    </text>
  );
}
