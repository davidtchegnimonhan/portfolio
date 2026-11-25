"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { LOCALES } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type Theme = "light" | "dark";

// Le thème vit sur <html data-theme>, posé avant l'hydratation par le script du layout.
function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const readTheme = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark") as Theme;

export function ThemeToggle({ ui }: { ui: Dictionary["ui"] }) {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "dark" as Theme);
  const next: Theme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => {
        document.documentElement.dataset.theme = next;
        try {
          localStorage.setItem("theme", next);
        } catch {
          // Stockage indisponible : le thème vaut pour la visite en cours.
        }
      }}
      className="grid h-8 w-8 place-items-center rounded-full text-mute transition-colors hover:bg-surface-2 hover:text-fg"
      aria-label={next === "light" ? ui.toLight : ui.toDark}
      title={next === "light" ? ui.toLight : ui.toDark}
    >
      {theme === "dark" ? <Sun className="h-4 w-4" strokeWidth={1.5} /> : <Moon className="h-4 w-4" strokeWidth={1.5} />}
    </button>
  );
}

export function LanguageSwitch({ lang, ui }: { lang: Locale; ui: Dictionary["ui"] }) {
  const pathname = usePathname();
  const rest = pathname.replace(/^\/(fr|en)(?=\/|$)/, "");

  return (
    <div role="group" aria-label={ui.language} className="flex items-center rounded-full bg-surface-2 p-0.5 font-mono text-[11px]">
      {LOCALES.map((locale) => {
        const active = locale === lang;
        return (
          <Link
            key={locale}
            href={`/${locale}${rest}`}
            hrefLang={locale}
            aria-current={active ? "true" : undefined}
            title={active ? undefined : ui.switchLanguage}
            className={`rounded-full px-2.5 py-1 uppercase transition-colors ${
              active ? "bg-fg text-bg" : "text-mute hover:text-fg"
            }`}
          >
            {locale}
          </Link>
        );
      })}
    </div>
  );
}
