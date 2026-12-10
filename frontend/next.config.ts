import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // As imagens de public/ já estão em WebP e no tamanho máximo que o site usa.
    // Menos larguras = menos versões para o servidor gerar; o cache longo evita refazer a cada visita.
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [32, 64, 128, 256, 384],
    formats: ["image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
