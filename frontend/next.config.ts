import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // As imagens de public/ já estão em WebP e no tamanho máximo que o site usa.
    // Menos larguras = menos versões para o servidor gerar. Cache de 1 hora: imagem trocada aparece logo,
    // e depois disso o navegador só confere se mudou (resposta 304, sem baixar de novo).
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [32, 64, 128, 256, 384],
    formats: ["image/webp"],
    minimumCacheTTL: 60 * 60,
    // Imagens locais sem query, ou com a versão dos recortes (VERSAO_RECORTES em components/testes/Simbolo.tsx).
    // Trocar a versão lá e aqui muda o endereço, e o navegador baixa de novo em vez de usar a cópia guardada.
    localPatterns: [
      { pathname: "/images/**", search: "" },
      { pathname: "/images/**", search: "?v=3" },
    ],
  },
};

export default nextConfig;
