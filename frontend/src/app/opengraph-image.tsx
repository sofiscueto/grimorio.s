import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/brand";
import { capasDosUniversos } from "@/lib/inicio";
import { MUNDOS_NAV } from "@/lib/navegacao";

/**
 * A imagem da prévia do link (WhatsApp, Twitter etc.), desenhada como a capa da página inicial (components/inicio/Capa):
 * céu roxo escuro com estrelas, a linha com ✦, o nome em Cormorant com o mesmo espaçamento, a frase e, no pé, as capas
 * dos universos meio apagadas. O twitter-image.tsx reaproveita esta.
 */

export const alt = `${SITE_NAME}: ${SITE_TAGLINE}`;
export const size = { width: 1200, height: 630 };
// em jpeg: o png passava de 300 KB, e o WhatsApp não mostra imagem maior que isso
export const contentType = "image/jpeg";

// cores do tema escuro (globals.css)
const BG = "#0b0614";
const INK = "#f2ebfa";
const MUTE = "#a99bba";
const VIOLETA = "#c4b3ff";

/** Quantos mundos o menu "Mundos" mostra (sem repetir endereço). */
const MUNDOS = new Set(MUNDOS_NAV.flatMap((g) => g.itens.map((m) => m.href))).size;

/** Seis capas espalhadas pela lista, para a fileira variar de universo. */
function seisCapas(): string[] {
  const todas = capasDosUniversos();
  if (todas.length <= 6) return todas;
  return Array.from({ length: 6 }, (_, i) => todas[Math.floor((i * todas.length) / 6)]);
}

/** A fonte do Google em TTF, só com as letras usadas (o next/og não lê o woff2 que o next/font guarda). */
async function fonte(familia: string, peso: number, texto: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${familia}:wght@${peso}&text=${encodeURIComponent(texto)}`)).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

/**
 * A capa do disco como data URL em JPEG: o next/og não lê webp, então o sharp (que vem com o Next) converte, já no
 * tamanho da fileira. Se faltar a capa ou o sharp, a fileira só fica com um espaço a menos.
 */
async function capa(src: string): Promise<string | null> {
  try {
    const { default: sharp } = await import("sharp");
    const dados = await sharp(await readFile(join(process.cwd(), "public", src)))
      .resize(392, 220, { fit: "cover" })
      .jpeg({ quality: 80 })
      .toBuffer();
    return `data:image/jpeg;base64,${dados.toString("base64")}`;
  } catch {
    return null;
  }
}

/** Estrelas fixas (mesma semente sempre, para a imagem não mudar a cada build). */
function estrelas() {
  let s = 11;
  const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  return Array.from({ length: 110 }, () => ({ x: r() * 1200, y: r() * 630, t: r() < 0.88 ? 1.5 : 2.5, o: 0.15 + r() * 0.55 }));
}

export default async function Image() {
  const nome = SITE_NAME.toUpperCase();
  const linha = `${MUNDOS} mundos · descubra com seus amigos`;
  const [serifada, figtree, capas] = await Promise.all([
    fonte("Cormorant+Garamond", 500, nome + SITE_TAGLINE),
    fonte("Figtree", 500, linha),
    Promise.all(seisCapas().map(capa)),
  ]);

  const png = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          backgroundColor: BG,
          backgroundImage: [
            "radial-gradient(circle at 10% 0%, rgba(120, 80, 255, 0.26), transparent 55%)",
            "radial-gradient(circle at 95% 30%, rgba(255, 120, 90, 0.11), transparent 45%)",
            "radial-gradient(circle at 0% 75%, rgba(120, 80, 255, 0.16), transparent 50%)",
          ].join(", "),
          color: INK,
        }}
      >
        {estrelas().map((e, i) => (
          <div key={i} style={{ position: "absolute", left: e.x, top: e.y, width: e.t, height: e.t, borderRadius: 9999, backgroundColor: "#ffffff", opacity: e.o }} />
        ))}

        {/* o meio: linha com ✦, nome, frase e quantos mundos */}
        <div style={{ display: "flex", flex: 1, flexDirection: "column", alignItems: "center", justifyContent: "center", paddingTop: 10 }}>
          <svg viewBox="0 0 240 20" width={150} height={13} style={{ color: VIOLETA }}>
            <line x1="0" y1="10" x2="96" y2="10" stroke={VIOLETA} strokeOpacity="0.55" strokeWidth="1" />
            <circle cx="102" cy="10" r="1.6" fill={VIOLETA} />
            <path d="M120 1 L122.6 7.4 L129 10 L122.6 12.6 L120 19 L117.4 12.6 L111 10 L117.4 7.4 Z" fill={VIOLETA} />
            <circle cx="138" cy="10" r="1.6" fill={VIOLETA} />
            <line x1="144" y1="10" x2="240" y2="10" stroke={VIOLETA} strokeOpacity="0.55" strokeWidth="1" />
          </svg>
          {/* tracking de 0.2em, com o mesmo tanto na esquerda para compensar o espaço depois do último O */}
          <div style={{ marginTop: 22, paddingLeft: "0.2em", fontFamily: "Cormorant", fontWeight: 500, fontSize: 120, lineHeight: 1, letterSpacing: "0.2em" }}>{nome}</div>
          <div style={{ marginTop: 16, fontFamily: "Cormorant", fontWeight: 500, fontSize: 40 }}>{SITE_TAGLINE}</div>
          <div style={{ marginTop: 14, fontFamily: "Figtree", fontWeight: 500, fontSize: 23, color: MUTE }}>{linha}</div>
        </div>

        {/* o pé: seis capas meio apagadas, sumindo nas pontas */}
        <div style={{ display: "flex", position: "relative", justifyContent: "center", paddingBottom: 34 }}>
          <div style={{ display: "flex", gap: 12, opacity: 0.4 }}>
            {capas.map((src, i) =>
              src ? (
                // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
                <img key={i} src={src} width={196} height={110} style={{ borderRadius: 12, objectFit: "cover" }} />
              ) : null
            )}
          </div>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 190, backgroundImage: `linear-gradient(to right, ${BG}, transparent)` }} />
          <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 190, backgroundImage: `linear-gradient(to left, ${BG}, transparent)` }} />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        ...(serifada ? [{ name: "Cormorant", data: serifada, weight: 500 as const, style: "normal" as const }] : []),
        ...(figtree ? [{ name: "Figtree", data: figtree, weight: 500 as const, style: "normal" as const }] : []),
      ],
    }
  );
  const { default: sharp } = await import("sharp");
  const jpeg = await sharp(Buffer.from(await png.arrayBuffer())).jpeg({ quality: 84, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": contentType } });
}
