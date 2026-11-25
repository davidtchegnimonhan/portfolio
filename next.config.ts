import type { NextConfig } from "next";

// Autorise seulement le projet Supabase configuré, pas les autres projets sous le même domaine.
const supabaseHost = process.env.NEXT_PUBLIC_SUPABASE_URL ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL) : null;

const nextConfig: NextConfig = {
  // Un package-lock.json traîne plus haut dans l'arborescence : on fixe la racine.
  turbopack: { root: __dirname },
  images: {
    // Uniquement avec un Supabase local (développement) : Next refuse sinon les images servies par une IP privée.
    dangerouslyAllowLocalIP: ["localhost", "127.0.0.1"].includes(supabaseHost?.hostname ?? ""),
    remotePatterns: [
      ...(supabaseHost
        ? [
            {
              protocol: supabaseHost.protocol.replace(":", "") as "http" | "https",
              hostname: supabaseHost.hostname,
              port: supabaseHost.port,
              pathname: "/storage/v1/object/public/**",
            },
          ]
        : []),
    ],
  },
  // @react-pdf/renderer s'exécute côté serveur, hors bundle.
  serverExternalPackages: ["@react-pdf/renderer"],
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          ...(process.env.NODE_ENV === "production"
            ? [{ key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" }]
            : []),
        ],
      },
    ];
  },
};

export default nextConfig;
