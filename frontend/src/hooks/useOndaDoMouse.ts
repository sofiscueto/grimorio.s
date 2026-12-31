import { useEffect, type RefObject } from "react";

/** Até onde o mouse alcança (em px), o quanto a letra mais perto cresce e sobe, e a onda que balança. */
const ALCANCE = 190;
const ESCALA = 0.16;
const SUBIDA = 0.08; // fração da altura da letra
const ONDA = 0.06; // balanço da onda, também em fração da altura
const VELOCIDADE_ONDA = 0.004; // quanto maior, mais rápido a onda corre

/**
 * O tempo (em ms) que a onda leva para alcançar o mouse e que a letra leva para acender e apagar. Vai do "devagar"
 * (mouse quase parado: tudo macio) ao "rápido" (mouse passando ligeiro: a onda vem junto, sem ficar para trás).
 * Medido em tempo, não em quadros: num monitor de 60 Hz ou num computador mais lento a resposta é a mesma.
 */
const SEGUE = { devagar: 90, rapido: 12 };
const ACENDE = { devagar: 140, rapido: 28 };
const APAGA = { devagar: 380, rapido: 110 };
/** Velocidade do mouse (px por ms) a partir da qual já conta como "rápido". */
const VELOZ = 2.2;

/** Quanto andar até o alvo neste quadro, para quem leva `tau` ms para chegar (curva exponencial, igual em qualquer taxa de quadros). */
const passo = (dt: number, tau: number) => 1 - Math.exp(-dt / tau);
const entre = (de: { devagar: number; rapido: number }, r: number) => de.devagar + (de.rapido - de.devagar) * r;

/**
 * As letras marcadas com data-letra dentro de `raiz` crescem, balançam e ganham cor perto do mouse, numa onda que
 * acompanha o cursor no ritmo de quem mexe: passando rápido, a onda e a cor chegam e vão rápido; passando devagar,
 * tudo vem devagar. Roda num requestAnimationFrame (sem re-renderizar o React). Para quando tudo volta ao lugar; com
 * "reduzir movimento" ligado, fica parado.
 */
export function useOndaDoMouse(raiz: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = raiz.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letras = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-letra]"));
    const forca = letras.map(() => 0); // quanto cada letra está "acesa" agora (0 a 1)
    let quadro = 0;
    let antes = 0; // hora do quadro anterior
    let alvo: { x: number; y: number; t: number } | null = null; // onde o mouse está
    let suave: { x: number; y: number } | null = null; // onde a onda acha que o mouse está
    let rapidez = 0; // 0 = mouse devagar, 1 = mouse rápido (já suavizado)
    let veloz = 0; // velocidade medida no último movimento, em px/ms

    // centro de cada letra no lugar original: offsetLeft/offsetTop ignoram a transformação
    // (medir a letra já aumentada faria a onda "puxar" a própria medida e tremer)
    const centro = (l: HTMLSpanElement) => {
      const pai = (l.offsetParent as HTMLElement | null)?.getBoundingClientRect() ?? { left: 0, top: 0 };
      return { x: pai.left + l.offsetLeft + l.offsetWidth / 2, y: pai.top + l.offsetTop + l.offsetHeight / 2 };
    };

    const desenhar = (t: number) => {
      quadro = 0;
      const dt = Math.min(64, antes ? t - antes : 16);
      antes = t;
      // a rapidez sobe na hora e desce aos poucos (o mouse que para não "freia" a onda de repente)
      const meta = Math.min(1, veloz / VELOZ);
      rapidez += (meta - rapidez) * passo(dt, meta > rapidez ? 20 : 160);
      veloz *= Math.exp(-dt / 60); // sem movimento novo, a velocidade medida vai a zero
      if (alvo) {
        suave = suave ?? { x: alvo.x, y: alvo.y };
        const k = passo(dt, entre(SEGUE, rapidez));
        suave.x += (alvo.x - suave.x) * k;
        suave.y += (alvo.y - suave.y) * k;
      }
      const sobe = passo(dt, entre(ACENDE, rapidez));
      const desce = passo(dt, entre(APAGA, rapidez));
      let mexendo = !!alvo || rapidez > 0.01;
      letras.forEach((l, i) => {
        let quer = 0;
        if (alvo && suave) {
          const c = centro(l);
          const f = Math.max(0, 1 - Math.hypot(c.x - suave.x, c.y - suave.y) / ALCANCE);
          quer = f * f * (3 - 2 * f); // borda suave
        }
        forca[i] += (quer - forca[i]) * (quer > forca[i] ? sobe : desce);
        if (Math.abs(quer - forca[i]) > 0.001) mexendo = true;
        const f = forca[i];
        // quem usa cor (o nome da capa) lê aqui o quanto a letra está acesa
        l.style.setProperty("--forca", f < 0.002 ? "0" : f.toFixed(3));
        if (f < 0.002) {
          l.style.transform = "";
          return;
        }
        const balanco = Math.sin(t * VELOCIDADE_ONDA - i * 0.55) * ONDA * f;
        l.style.transform = `translateY(${(-f * SUBIDA + balanco).toFixed(4)}em) scale(${(1 + f * ESCALA).toFixed(4)})`;
      });
      if (mexendo) quadro = requestAnimationFrame(desenhar);
      else antes = 0;
    };
    const pedir = () => {
      if (!quadro) quadro = requestAnimationFrame(desenhar);
    };
    const mover = (e: PointerEvent) => {
      const agora = e.timeStamp;
      if (alvo && agora > alvo.t) {
        const v = Math.hypot(e.clientX - alvo.x, e.clientY - alvo.y) / (agora - alvo.t);
        veloz = Math.max(veloz, v);
      }
      alvo = { x: e.clientX, y: e.clientY, t: agora };
      pedir();
    };
    const sair = () => {
      alvo = null;
      suave = null;
      pedir();
    };

    // escuta numa área um pouco maior que o texto, para a onda começar antes de encostar
    const area = el.parentElement ?? el;
    area.addEventListener("pointermove", mover);
    area.addEventListener("pointerleave", sair);
    return () => {
      area.removeEventListener("pointermove", mover);
      area.removeEventListener("pointerleave", sair);
      cancelAnimationFrame(quadro);
    };
  }, [raiz]);
}
