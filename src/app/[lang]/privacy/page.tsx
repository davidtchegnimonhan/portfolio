import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return {
    title: lang === "fr" ? "Confidentialité" : "Privacy",
    description:
      lang === "fr"
        ? "Informations sur les messages de contact et les journaux de sécurité du portfolio."
        : "Information about contact messages and security logs on this portfolio.",
    alternates: {
      canonical: `/${lang}/privacy`,
      languages: { fr: "/fr/privacy", en: "/en/privacy", "x-default": "/fr/privacy" },
    },
    robots: { index: true, follow: true },
  };
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const french = lang === "fr";
  return (
    <main className="mx-auto min-h-svh max-w-3xl px-5 py-20 md:px-10 md:py-28">
      <Link href={`/${lang}`} className="font-mono text-xs text-mute hover:text-fg">
        ← {french ? "Retour au portfolio" : "Back to portfolio"}
      </Link>
      <h1 className="mt-8 font-display text-5xl uppercase md:text-7xl">
        {french ? "Confidentialité" : "Privacy"}
      </h1>
      {french ? (
        <div className="mt-8 space-y-6 leading-relaxed text-mute">
          <p>
            Le formulaire de contact enregistre ton nom, ton adresse e-mail, ton message, la langue et la date dans la
            base du portfolio afin que David puisse le lire et y répondre depuis le backoffice. Aucun avis de nouveau
            message ni copie de réponse n’est envoyé dans sa boîte personnelle. Une réponse par e-mail est envoyée au
            correspondant uniquement quand David la déclenche depuis le backoffice.
          </p>
          <p>
            Pour la sécurité et le diagnostic, le serveur journalise les routes consultées, la méthode HTTP, le navigateur
            déclaré, la provenance (sans paramètres d’URL) et les refus d’accès ou sondes connues. Sur Vercel, l’adresse
            IP est chiffrée avant son stockage et le pays provient de l’en-tête du fournisseur. Ces journaux sont purgés
            après 30 jours. Le navigateur déclaré ne permet pas d’identifier de façon certaine un ordinateur ou une
            personne ; une « sonde suspecte » est un signal, pas une preuve de piratage.
          </p>
          <p>
            Les journaux ne stockent ni le contenu des requêtes API ni les paramètres d’URL. Les messages sont conservés
            jusqu’à leur suppression depuis le backoffice. L’hébergement et le fournisseur de base peuvent appliquer
            leurs propres journaux techniques selon leurs politiques.
          </p>
          <p>
            Pour demander l’accès à tes données ou leur suppression, écris à{" "}
            <a className="text-fg underline" href="mailto:davidtchegnimonhan@gmail.com">
              davidtchegnimonhan@gmail.com
            </a>
            .
          </p>
        </div>
      ) : (
        <div className="mt-8 space-y-6 leading-relaxed text-mute">
          <p>
            The contact form stores your name, email address, message, language and timestamp in the portfolio database
            so David can read and reply from the back office. No new-message alert or reply copy is sent to his personal
            inbox. An email reply is sent to the correspondent only when David sends it from the back office.
          </p>
          <p>
            For security and diagnostics, the server logs requested routes, HTTP method, declared browser, source
            (without URL parameters), access denials and known probes. On Vercel, the IP address is encrypted before
            storage and country comes from the hosting provider&apos;s header. These logs are purged after 30 days. A declared
            browser does not reliably identify a computer or person; a “suspected probe” is a signal, not proof of
            hacking.
          </p>
          <p>
            Logs do not store API request bodies or URL parameters. Messages remain stored until deleted from the back
            office. The hosting and database providers may keep their own technical logs under their policies.
          </p>
          <p>
            To request access to or deletion of your data, email{" "}
            <a className="text-fg underline" href="mailto:davidtchegnimonhan@gmail.com">
              davidtchegnimonhan@gmail.com
            </a>
            .
          </p>
        </div>
      )}
    </main>
  );
}
