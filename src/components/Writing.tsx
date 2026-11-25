"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { PoemRow } from "@/lib/content";
import type { MediumArticle } from "@/lib/medium";
import Reveal from "./Reveal";

type WritingProps = {
  lang: Locale;
  poems: PoemRow[];
  articles: MediumArticle[];
  t: Dictionary["writing"];
  mediumUrl: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

/** Les passages entre ** ** sont mis en valeur : lettres d'un acrostiche, par exemple. */
function Line({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*.+?\*\*)/).map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-medium text-accent">
            {part.slice(2, -2)}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** Strophes séparées par une ligne vide, vers par un retour à la ligne. */
const stanzasOf = (body: string) =>
  body
    .trim()
    .split(/\n\s*\n/)
    .map((stanza) => stanza.split("\n"));

/** Un sommaire à gauche, le poème à droite, comme un recueil ouvert ; puis les articles Medium. */
export default function Writing({ lang, poems, articles, t, mediumUrl }: WritingProps) {
  const [active, setActive] = useState(0);
  const poem = poems[Math.min(active, poems.length - 1)];

  return (
    <section className="px-3 pb-16 md:px-6 md:pb-24">
      <div className="rounded-[2.5rem] bg-surface px-5 py-14 md:px-10 md:py-20 lg:px-16">
        {poem ? (
          <div className="grid gap-14 md:grid-cols-12 md:gap-8">
            <Reveal className="md:col-span-4">
              <div role="tablist" aria-label={t.list} aria-orientation="vertical" className="flex flex-col gap-2">
                {poems.map((p, i) => {
                  const selected = p.id === poem.id;
                  // Une intertitre sépare les poèmes des textes en prose.
                  const heading = i === 0 || poems[i - 1].kind !== p.kind;
                  return (
                    <div key={`group-${p.id}`} className={heading && i > 0 ? "mt-6" : undefined}>
                      {heading && (
                        <p className="mb-2 px-5 font-mono text-xs text-mute">
                          {p.kind === "prose" ? t.textsLabel : t.poemsLabel}
                          {p.kind === "poem" && t.note && <span className="text-dim"> · {t.note}</span>}
                        </p>
                      )}
                    <button
                      key={p.id}
                      id={`poem-tab-${p.id}`}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      aria-controls="poem-panel"
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActive(i)}
                      onKeyDown={(e) => {
                        if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
                        e.preventDefault();
                        const next = (i + (e.key === "ArrowDown" ? 1 : -1) + poems.length) % poems.length;
                        setActive(next);
                        document.getElementById(`poem-tab-${poems[next].id}`)?.focus();
                      }}
                      className={`flex w-full items-baseline gap-4 rounded-full px-5 py-3 text-left transition-colors ${
                        selected ? "bg-bg text-fg" : "text-dim hover:text-mute"
                      }`}
                    >
                      <span className={`font-mono text-xs ${selected ? "text-accent" : ""}`}>{pad(i + 1)}</span>
                      <span className="flex-1 font-display text-2xl uppercase md:text-3xl">{p.title}</span>
                      {p.year && <span className="font-mono text-xs">{p.year}</span>}
                    </button>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            <div
              id="poem-panel"
              role="tabpanel"
              aria-labelledby={`poem-tab-${poem.id}`}
              lang={lang === "fr" ? undefined : "fr"}
              className="md:col-span-7 md:col-start-6"
            >
              <AnimatePresence mode="wait">
                <motion.article
                  key={poem.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-mono text-xs text-mute">
                    {poem.kind === "prose" ? t.text : t.poem} {pad(active + 1)} / {pad(poems.length)}
                  </p>
                  <h3 className="mt-6 text-[clamp(2rem,4vw,3.25rem)] font-light italic leading-tight">{poem.title}</h3>
                  {/* La prose se lit en paragraphes, le poème garde ses vers. */}
                  <div className="mt-10 space-y-6 border-l-2 border-accent/40 pl-6 md:pl-10">
                    {stanzasOf(poem.body).map((stanza, s) =>
                      poem.kind === "prose" ? (
                        <p key={s} className="text-[clamp(1rem,1.4vw,1.15rem)] leading-relaxed text-fg/85">
                          {stanza.join(" ")}
                        </p>
                      ) : (
                        <p key={s} className="text-[clamp(1.2rem,2.1vw,1.7rem)] font-light leading-[1.55] text-fg/90">
                          {stanza.map((line, l) => (
                            <span key={l} className="block">
                              <Line text={line} />
                            </span>
                          ))}
                        </p>
                      ),
                    )}
                  </div>
                  <p className="mt-10 font-mono text-xs text-mute">
                    David Tchegnimonhan{poem.year ? `, ${poem.year}` : ""}
                  </p>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        ) : (
          <p className="rounded-[1.75rem] border border-dashed border-line px-6 py-12 text-center font-mono text-sm text-mute">
            {t.noPoems}
          </p>
        )}

        <Reveal className="mt-20 md:mt-28">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
            <h3 className="font-display text-3xl uppercase md:text-4xl">{t.articles}</h3>
            <a
              href={mediumUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-mute transition-colors hover:text-accent"
            >
              {t.allArticles} ↗
            </a>
          </div>
          {articles.length > 0 ? (
            <ul>
              {articles.map((article) => (
                <li key={article.url} className="border-b border-line">
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-6 py-5 transition-[padding] duration-500 hover:pl-2"
                  >
                    <span className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                      <time dateTime={article.publishedAt} className="shrink-0 font-mono text-xs text-mute">
                        {new Intl.DateTimeFormat(lang, { month: "short", year: "numeric" }).format(new Date(article.publishedAt))}
                      </time>
                      <span className="text-lg leading-snug md:text-xl">{article.title}</span>
                    </span>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-bg transition-colors group-hover:bg-accent group-hover:text-bg">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                      <span className="sr-only">{t.readOnMedium}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="pt-6 text-sm text-mute">{t.articlesUnavailable}</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
