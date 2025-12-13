import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Otimização de Performance
  experimental: {
    // Otimizar imports de pacotes grandes
    optimizePackageImports: [
      "@mantine/core",
      "@mantine/hooks",
      "@mantine/form",
      "@mantine/modals",
      "@mantine/carousel",
      "@mantine/dates",
      "lucide-react",
      "@tabler/icons-react",
    ],
  },

  // Configuração de Imagens
  images: {
    // Domínios permitidos para otimização de imagens
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
      },
      {
        protocol: "https",
        hostname: "**.supabase.co",
      },
            {
        protocol: "https",
        hostname: "**.unsplash.com",
      },
    ],
    // Formatos modernos de imagem
    formats: ["image/avif", "image/webp"],
    // Tamanhos de dispositivos para responsive images
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    // Tamanhos de imagens
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Compiler Options
  compiler: {
    // Remover console.log em produção
    removeConsole: process.env.NODE_ENV === "production" ? {
      exclude: ["error", "warn"],
    } : false,
  },

  // Headers de Segurança e Performance
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
