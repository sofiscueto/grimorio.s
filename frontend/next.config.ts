import type { NextConfig } from "next";

/**
 * Cabeçalhos de segurança em todas as páginas: ninguém coloca o site dentro de um iframe de outro (contra
 * clique falso), o navegador não "adivinha" o tipo dos arquivos, o endereço completo não vaza para outros
 * sites e câmera, microfone e localização ficam desligados. Em produção, o navegador passa a exigir HTTPS.
 */
const SEGURANCA = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  ...(process.env.NODE_ENV === "production" ? [{ key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" }] : []),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: SEGURANCA }];
  },
  images: {
    // As imagens de public/ já estão em WebP e no tamanho máximo que o site usa.
    // Menos larguras = menos versões para o servidor gerar. Cache de 1 hora: imagem trocada aparece logo,
    // e depois disso o navegador só confere se mudou (resposta 304, sem baixar de novo).
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [32, 64, 128, 256, 384],
    formats: ["image/webp"],
    // 75 é o padrão; 85 é a dos fundos grandes (HeroBackground), que precisam de mais nitidez
    qualities: [75, 85],
    minimumCacheTTL: 60 * 60,
    // Imagens locais sem query, ou com a versão dos recortes (VERSAO_RECORTES em components/testes/Simbolo.tsx).
    // Trocar a versão lá e aqui muda o endereço, e o navegador baixa de novo em vez de usar a cópia guardada.
    // Fotos de perfil enviadas pelas pessoas (guardadas no Cloudinary, já em 400x400)
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com", pathname: "/*/image/upload/**", search: "" }],
    localPatterns: [
      { pathname: "/images/**", search: "" },
      { pathname: "/images/**", search: "?v=12" },
    ],
  },
};

export default nextConfig;
