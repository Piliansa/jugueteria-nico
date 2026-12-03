import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Vercel (plan gratis) permite solo 5.000 transformaciones de imagen por
    // mes. Con "unoptimized" las imágenes se sirven directo desde Supabase
    // Storage, sin pasar por el optimizador de Vercel, así que no se agota
    // ese límite. Por eso conviene subir las fotos ya achicadas (~600 px).
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dardzregimzpflblteuk.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;
