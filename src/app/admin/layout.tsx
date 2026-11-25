import type { Metadata } from "next";
import Script from "next/script";
import { headers } from "next/headers";
import { Anton, Inter, JetBrains_Mono } from "next/font/google";
import "../globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}})()`;

export const metadata: Metadata = {
  title: "Tableau de bord, portfolio",
  robots: { index: false, follow: false },
};

/** Racine distincte du site public : pas de défilement doux, pas de navigation publique. */
export default async function AdminRootLayout({ children }: LayoutProps<"/admin">) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <html
      lang="fr"
      data-theme="dark"
      suppressHydrationWarning
      className={`${anton.variable} ${inter.variable} ${jetbrains.variable} antialiased`}
    >
      <Script id="admin-theme" nonce={nonce} strategy="beforeInteractive">
        {themeScript}
      </Script>
      <body className="font-normal">{children}</body>
    </html>
  );
}
