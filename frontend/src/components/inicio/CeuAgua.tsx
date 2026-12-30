"use client";

import { useEffect, useRef } from "react";
import { BRILHOS, CINTILAS, STARS } from "@/components/Starfield";

/** Tamanho (px) de cada quadradinho da água; quanto ela perde a cada passo (some em cerca de 1,5 s). */
const CELULA = 7;
const PERDA = 0.962;

const VERTICE = `
attribute vec2 canto;
void main() { gl_Position = vec4(canto, 0.0, 1.0); }
`;

// A água diz para que lado a superfície está inclinada (vermelho e verde); o céu é visto através dela, um pouco torto.
// Na textura das estrelas, o vermelho é a força da luz e o verde, o tempo do piscar.
const PIXEL = `
precision mediump float;
uniform sampler2D ceu;
uniform sampler2D agua;
uniform vec2 tamanho;
uniform float densidade;
uniform float agora;
uniform vec3 cor;
uniform float brilho;

void main() {
  vec2 p = vec2(gl_FragCoord.x, tamanho.y * densidade - gl_FragCoord.y) / densidade;
  vec2 incl = texture2D(agua, p / tamanho).rg * 2.0 - 1.0039;
  vec4 t = texture2D(ceu, (p + incl * 22.0) / tamanho);
  float fase = t.g / max(t.r, 0.001);
  float pisca = 0.68 + 0.32 * sin(agora * (1.2 + fase * 1.1) + fase * 6.2832);
  float reflexo = smoothstep(0.02, 0.45, dot(incl, vec2(-0.6, -0.8))) * 0.035;
  float a = clamp(t.r * pisca * brilho + reflexo, 0.0, 1.0);
  gl_FragColor = vec4(cor * a, a);
}
`;

/** Desenha as mesmas estrelas do céu parado, nas mesmas posições. */
function pintar(tela: HTMLCanvasElement, w: number, h: number, densidade: number) {
  tela.width = Math.round(w * densidade);
  tela.height = Math.round(h * densidade);
  const c = tela.getContext("2d")!;
  c.scale(densidade, densidade);
  c.fillStyle = "#000";
  c.fillRect(0, 0, w, h);
  c.globalCompositeOperation = "lighter";
  const tinta = (atraso: number, luz: number) => `rgb(${Math.round(255 * luz)} ${Math.round(255 * luz * (Math.abs(atraso) % 1))} 0)`;
  for (const s of STARS) {
    c.fillStyle = tinta(s.delay, 1);
    c.beginPath();
    c.arc((s.left / 100) * w, (s.top / 100) * h, s.size / 2 + 0.15, 0, Math.PI * 2);
    c.fill();
  }
  for (const b of BRILHOS) {
    const x = (b.left / 100) * w;
    const y = (b.top / 100) * h;
    const halo = c.createRadialGradient(x, y, 0, x, y, 8);
    halo.addColorStop(0, tinta(b.delay, 0.9));
    halo.addColorStop(0.2, tinta(b.delay, 0.55));
    halo.addColorStop(1, "rgb(0 0 0)");
    c.fillStyle = halo;
    c.fillRect(x - 8, y - 8, 16, 16);
  }
  const ponta = new Path2D("M12 0C12.9 7.6 16.4 11.1 24 12C16.4 12.9 12.9 16.4 12 24C11.1 16.4 7.6 12.9 0 12C7.6 11.1 11.1 7.6 12 0Z");
  for (const s of CINTILAS) {
    c.save();
    c.translate((s.left / 100) * w, (s.top / 100) * h);
    c.scale(s.size / 24, s.size / 24);
    c.fillStyle = tinta(s.sparkleDelay, 0.85);
    c.fill(ponta);
    c.restore();
  }
}

/**
 * O céu da capa como água: o mouse (ou o dedo) abre ondas que entortam as estrelas e somem em 1,5 s.
 * Só o fundo se mexe. Para quando a capa sai da tela; com "reduzir movimento", ou sem WebGL, fica o céu de sempre.
 */
export default function CeuAgua() {
  const tela = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = tela.current;
    const capa = canvas?.parentElement;
    if (!canvas || !capa || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gl = canvas.getContext("webgl", { antialias: false, depth: false });
    if (!gl) return;

    const programa = gl.createProgram()!;
    for (const [tipo, fonte] of [
      [gl.VERTEX_SHADER, VERTICE],
      [gl.FRAGMENT_SHADER, PIXEL],
    ] as const) {
      const s = gl.createShader(tipo)!;
      gl.shaderSource(s, fonte);
      gl.compileShader(s);
      gl.attachShader(programa, s);
    }
    gl.linkProgram(programa);
    if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) return;
    gl.useProgram(programa);

    const cantos = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, cantos);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const canto = gl.getAttribLocation(programa, "canto");
    gl.enableVertexAttribArray(canto);
    gl.vertexAttribPointer(canto, 2, gl.FLOAT, false, 0, 0);

    const novaTextura = (unidade: number) => {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + unidade);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      return t;
    };
    const textura = novaTextura(0);
    const superficie = novaTextura(1);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);

    const onde = (nome: string) => gl.getUniformLocation(programa, nome);
    const u = { tamanho: onde("tamanho"), densidade: onde("densidade"), agora: onde("agora"), ceu: onde("ceu"), agua: onde("agua"), cor: onde("cor"), brilho: onde("brilho") };

    const relogio = () => performance.now() / 1000;
    const inicio = relogio();
    const agora = () => relogio() - inicio;
    gl.uniform1i(u.ceu, 0);
    gl.uniform1i(u.agua, 1);

    // a água: a altura agora e no passo anterior, numa grade bem menor que a tela
    let colunas = 0;
    let linhas = 0;
    let altura = new Float32Array(0);
    let antes = new Float32Array(0);
    let inclinacao = new Uint8Array(0);
    let ultimoToque = -10;
    let calma = false;
    let anterior: { x: number; y: number; t: number } | null = null;

    const enviar = () => {
      gl.activeTexture(gl.TEXTURE1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, colunas, linhas, 0, gl.RGB, gl.UNSIGNED_BYTE, inclinacao);
    };
    const aquietar = () => {
      altura.fill(0);
      antes.fill(0);
      inclinacao.fill(128);
      enviar();
      calma = true;
    };
    /** Um passo da água: cada ponto vai na direção da média dos vizinhos e perde um pouco de força. */
    const passo = () => {
      for (let y = 1; y < linhas - 1; y++) {
        for (let i = y * colunas + 1, fim = i + colunas - 2; i < fim; i++) {
          antes[i] = ((altura[i - 1] + altura[i + 1] + altura[i - colunas] + altura[i + colunas]) / 2 - antes[i]) * PERDA;
        }
      }
      [altura, antes] = [antes, altura];
    };
    const inclinar = () => {
      for (let y = 1; y < linhas - 1; y++) {
        for (let x = 1; x < colunas - 1; x++) {
          const i = y * colunas + x;
          inclinacao[i * 3] = 128 + Math.max(-127, Math.min(127, (altura[i + 1] - altura[i - 1]) * 160));
          inclinacao[i * 3 + 1] = 128 + Math.max(-127, Math.min(127, (altura[i + colunas] - altura[i - colunas]) * 160));
        }
      }
      enviar();
    };
    /** Encosta na água: um afundado redondo e macio. */
    const afundar = (x: number, y: number, forca: number) => {
      const cx = x / CELULA;
      const cy = y / CELULA;
      for (let j = Math.floor(cy - 3); j <= cy + 3; j++) {
        for (let i = Math.floor(cx - 3); i <= cx + 3; i++) {
          if (i < 1 || j < 1 || i >= colunas - 1 || j >= linhas - 1) continue;
          const d = Math.hypot(i - cx, j - cy) / 3;
          if (d < 1) altura[j * colunas + i] -= forca * (0.5 + 0.5 * Math.cos(Math.PI * d));
        }
      }
    };

    const cores = () => {
      const escuro = document.documentElement.classList.contains("dark");
      if (escuro) gl.uniform3f(u.cor, 0.93, 0.9, 1);
      else gl.uniform3f(u.cor, 0.42, 0.3, 0.82);
      gl.uniform1f(u.brilho, escuro ? 0.9 : 0.45);
    };

    const medida = document.createElement("canvas");
    const acertar = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      const densidade = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(w * densidade);
      canvas.height = Math.round(h * densidade);
      gl.viewport(0, 0, canvas.width, canvas.height);
      pintar(medida, w, h, densidade);
      gl.activeTexture(gl.TEXTURE0);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, medida);
      gl.uniform2f(u.tamanho, w, h);
      gl.uniform1f(u.densidade, densidade);
      colunas = Math.ceil(w / CELULA);
      linhas = Math.ceil(h / CELULA);
      altura = new Float32Array(colunas * linhas);
      antes = new Float32Array(colunas * linhas);
      inclinacao = new Uint8Array(colunas * linhas * 3);
      aquietar();
    };

    /** O caminho do mouse ou do dedo vira um rastro contínuo, e não uma sequência de pingos. */
    const tocar = (clientX: number, clientY: number, batida = false) => {
      const r = canvas.getBoundingClientRect();
      const x = clientX - r.left;
      const y = clientY - r.top;
      const t = agora();
      if (batida) afundar(x, y, 0.5);
      else if (anterior && t - anterior.t < 0.2) {
        const passos = Math.ceil(Math.hypot(x - anterior.x, y - anterior.y) / CELULA / 1.5);
        for (let k = 1; k <= passos; k++) afundar(anterior.x + ((x - anterior.x) * k) / passos, anterior.y + ((y - anterior.y) * k) / passos, 0.07);
      }
      anterior = { x, y, t };
      ultimoToque = t;
      calma = false;
    };
    const ponteiro = (e: PointerEvent) => tocar(e.clientX, e.clientY);
    const batida = (e: PointerEvent) => tocar(e.clientX, e.clientY, true);
    const dedo = (e: TouchEvent) => tocar(e.touches[0].clientX, e.touches[0].clientY);

    let quadro = 0;
    let resto = 0;
    let ultimoQuadro = 0;
    const desenhar = () => {
      const t = agora();
      // a água anda sempre 60 passos por segundo, qualquer que seja a tela
      resto = Math.min(resto + (t - ultimoQuadro) * 60, 3);
      ultimoQuadro = t;
      if (!calma) {
        for (; resto >= 1; resto--) passo();
        if (t - ultimoToque > 2) aquietar();
        else inclinar();
      } else resto = 0;
      gl.uniform1f(u.agora, t);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      quadro = requestAnimationFrame(desenhar);
    };
    const parar = () => {
      cancelAnimationFrame(quadro);
      quadro = 0;
    };
    const vigia = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) parar();
      else if (!quadro) desenhar();
    });
    const tema = new MutationObserver(cores);
    const tamanho = new ResizeObserver(acertar);
    const perdeu = () => {
      parar();
      delete capa.dataset.agua;
    };

    acertar();
    cores();
    capa.dataset.agua = "";
    vigia.observe(canvas);
    tamanho.observe(canvas);
    tema.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    canvas.addEventListener("webglcontextlost", perdeu);
    capa.addEventListener("pointermove", ponteiro, { passive: true });
    capa.addEventListener("pointerdown", batida, { passive: true });
    // no celular o dedo também está rolando a página: as ondas acompanham mesmo assim
    capa.addEventListener("touchmove", dedo, { passive: true });

    return () => {
      parar();
      vigia.disconnect();
      tamanho.disconnect();
      tema.disconnect();
      canvas.removeEventListener("webglcontextlost", perdeu);
      capa.removeEventListener("pointermove", ponteiro);
      capa.removeEventListener("pointerdown", batida);
      capa.removeEventListener("touchmove", dedo);
      delete capa.dataset.agua;
      gl.deleteTexture(textura);
      gl.deleteTexture(superficie);
      gl.deleteBuffer(cantos);
      gl.deleteProgram(programa);
    };
  }, []);

  return <canvas ref={tela} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
