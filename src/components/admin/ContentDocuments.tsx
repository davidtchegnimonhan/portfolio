"use client";

import { useActionState, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { saveSiteDocument, type ActionState } from "@/app/admin/actions";
import { Field, FormError, inputClass, SubmitButton } from "./ui";

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

export type EditableDocument = {
  key: string;
  label: string;
  value: Json;
  template: Json;
  updatedAt: string | null;
};

const FIELD_LABELS: Record<string, string> = {
  identity: "Identité",
  links: "Liens et réseaux",
  navItems: "Navigation",
  skills: "Compétences",
  roadmap: "Feuille de route",
  spokenLanguages: "Langues parlées",
  experience: "Parcours professionnel",
  education: "Formation",
  projects: "Projets",
  interests: "Centres d’intérêt",
  meta: "Référencement (SEO)",
  sections: "Titres des sections",
  ui: "Libellés de l’interface",
  hero: "Page d’accueil",
  about: "À propos",
  languages: "Langues",
  creations: "Créations",
  events: "Événements",
  certifications: "Certifications",
  writing: "Écriture",
  contact: "Formulaire de contact",
  footer: "Pied de page",
  firstName: "Prénom",
  fullName: "Nom complet",
  displayName: "Nom affiché",
  monogram: "Monogramme",
  email: "Adresse e-mail",
  github: "GitHub",
  linkedin: "LinkedIn",
  hackthebox: "Hack The Box",
  tryhackme: "TryHackMe",
  medium: "Medium",
  page: "Page dédiée",
  file: "Nom du fichier",
  name: "Nom",
  detail: "Détail",
  tag: "Badge",
  items: "Éléments",
  org: "Organisation",
  current: "En cours",
  stack: "Technologies",
  code: "Code",
  native: "Nom natif",
  title: "Titre",
  category: "Catégorie",
  featured: "À la une",
  visual: "Visuel",
  href: "Lien",
  article: "Lien de l’article",
  githubUrl: "Lien GitHub",
  deploymentUrl: "Lien de déploiement",
  description: "Description",
  keywords: "Mots-clés",
  label: "Libellé",
  labels: "Libellés",
  tagline: "Accroche",
  badge: "Badge",
  city: "Ville",
  scroll: "Texte de défilement",
  photoAlt: "Description de la photo",
  heading: "Titre principal",
  statement: "Déclaration",
  intro: "Introduction",
  quote: "Citation",
  offense: "Offensive",
  defense: "Défensive",
  offenseItems: "Points d’offensive",
  defenseItems: "Points de défensive",
  blocks: "Blocs de texte",
  kicker: "Sur-titre",
  text: "Texte",
  role: "Intitulé",
  period: "Période",
  place: "Lieu",
  groups: "Groupes",
  names: "Noms",
  lede: "Texte d’introduction",
  seeAll: "Lien « tout voir »",
  pageLede: "Introduction de la page",
  repo: "Dépôt",
  deployed: "Déployé",
  onRequest: "Sur demande",
  highlight: "Mise en avant",
  kinds: "Types d’événement",
  issued: "Délivrée",
  expires: "Expire",
  credential: "Identifiant",
  verify: "Vérification",
  certificate: "Certificat",
  empty: "Texte quand la liste est vide",
  poemsLabel: "Libellé poèmes",
  textsLabel: "Libellé textes",
  note: "Note",
  articles: "Articles",
  readOnMedium: "Lien Medium",
  allArticles: "Tous les articles",
  articlesUnavailable: "Articles indisponibles",
  noPoems: "Aucun poème",
  publicProfile: "Profil public",
  formTitle: "Titre du formulaire",
  direct: "Contact direct",
  subject: "Sujet",
  subjectPlaceholder: "Exemple de sujet",
  message: "Message",
  send: "Envoyer",
  sending: "Envoi en cours",
  sent: "Message envoyé",
  privacy: "Confidentialité",
  errors: "Messages d’erreur",
  rate: "Trop de messages",
  unavailable: "Indisponible",
  generic: "Erreur générique",
  status: "Statut",
  rights: "Mentions légales",
  headline: "Titre du CV",
  location: "Localisation",
  profile: "Profil",
  phone: "Téléphone",
  githubHandle: "Pseudo GitHub",
  hacktheboxHandle: "Pseudo Hack The Box",
  tryhackmeHandle: "Pseudo TryHackMe",
  more: "Informations complémentaires",
  scan: "Lien du QR code",
  portfolio: "Portfolio",
  summary: "Résumé",
  kind: "Type",
  close: "Fermer",
  open: "Ouvrir",
  previous: "Précédent",
  next: "Suivant",
};

const LONG_KEYS = new Set([
  "text",
  "statement",
  "intro",
  "quote",
  "profile",
  "summary",
  "description",
  "body",
  "message",
  "headline",
  "note",
  "lede",
  "offense",
  "defense",
  "texts",
  "privacy",
]);

function labelFor(key: string | number) {
  const value = String(key);
  return (
    FIELD_LABELS[value] ??
    value
      .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
      .replace(/[_-]+/g, " ")
      .replace(/^./, (first) => first.toUpperCase())
  );
}

function isRecord(value: Json | undefined): value is { [key: string]: Json } {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function clone<T extends Json>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function optionsFor(template: Json | undefined, key: string | number): string[] {
  if (!Array.isArray(template)) return [];
  const values = template
    .filter(isRecord)
    .map((item) => item[String(key)])
    .filter((item): item is string => typeof item === "string");
  return Array.from(new Set(values));
}

function newItem(template: Json | undefined, current: Json | undefined): Json {
  const source = Array.isArray(template) && template.length ? template[0] : Array.isArray(current) && current.length ? current[0] : "";
  const item = typeof source === "object" && source !== null ? clone(source) : source;
  if (isRecord(item) && typeof item.id === "string") item.id = `element-${Date.now().toString(36)}`;
  return item;
}

function ValueEditor({
  value,
  template,
  path,
  onChange,
}: {
  value: Json;
  template: Json | undefined;
  path: (string | number)[];
  onChange: (value: Json) => void;
}) {
  const key = path[path.length - 1] ?? "";

  if (typeof value === "string") {
    const options = ["category", "visual", "detail"].includes(String(key)) ? optionsFor(template, key) : [];
    if (options.length && !options.includes(value)) options.unshift(value);
    if (options.length > 1) {
      return (
        <select value={value} onChange={(event) => onChange(event.target.value)} className={inputClass}>
          {options.map((option) => (
            <option key={option} value={option}>
              {labelFor(option)}
            </option>
          ))}
        </select>
      );
    }
    if (LONG_KEYS.has(String(key)) || value.length > 160) {
      return (
        <textarea
          value={value}
          rows={4}
          onChange={(event) => onChange(event.target.value)}
          className={`${inputClass} resize-y`}
        />
      );
    }
    return <input type="text" value={value} onChange={(event) => onChange(event.target.value)} className={inputClass} />;
  }

  if (typeof value === "number") {
    return (
      <input
        type="number"
        value={Number.isFinite(value) ? value : 0}
        onChange={(event) => onChange(Number(event.target.value))}
        className={inputClass}
      />
    );
  }

  if (typeof value === "boolean") {
    return (
      <input type="checkbox" checked={value} onChange={(event) => onChange(event.target.checked)} className="h-4 w-4 accent-current" />
    );
  }

  if (Array.isArray(value)) {
    if (value.every((item) => typeof item !== "object" || item === null)) {
      return (
        <textarea
          value={value.map(String).join("\n")}
          rows={Math.max(3, Math.min(12, value.length + 1))}
          onChange={(event) => onChange(event.target.value.split(/\r?\n/).filter((line) => line.trim() !== ""))}
          className={`${inputClass} resize-y font-mono text-xs`}
          placeholder="Un élément par ligne"
        />
      );
    }
    return (
      <div className="flex flex-col gap-3">
        {value.map((item, index) => (
          <div key={index} className="relative rounded-2xl border border-line bg-bg/40 p-4 pt-6">
            <button
              type="button"
              onClick={() => onChange(value.filter((_, position) => position !== index))}
              className="absolute right-3 top-2 inline-flex items-center gap-1 text-[11px] text-mute transition-colors hover:text-accent"
            >
              <Trash2 className="h-3 w-3" /> Retirer
            </button>
            <p className="mb-3 font-mono text-[11px] text-dim">Élément {index + 1}</p>
            <ValueEditor
              value={item}
              template={Array.isArray(template) ? template[index] ?? template[0] : undefined}
              path={[...path, index]}
              onChange={(next) => onChange(value.map((old, position) => (position === index ? next : old)))}
            />
          </div>
        ))}
        <button
          type="button"
          onClick={() => onChange([...value, newItem(template, value)])}
          className="inline-flex w-fit items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-xs text-mute transition-colors hover:border-accent hover:text-fg"
        >
          <Plus className="h-3.5 w-3.5" /> Ajouter un élément
        </button>
      </div>
    );
  }

  if (isRecord(value)) {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {Object.entries(value).map(([childKey, childValue]) => (
          <Field
            key={childKey}
            label={labelFor(childKey)}
            className={typeof childValue === "string" && (LONG_KEYS.has(childKey) || childValue.length > 160) ? "md:col-span-2" : ""}
          >
            <ValueEditor
              value={childValue}
              template={isRecord(template) ? template[childKey] : undefined}
              path={[...path, childKey]}
              onChange={(next) => onChange({ ...value, [childKey]: next })}
            />
          </Field>
        ))}
      </div>
    );
  }

  return <span className="text-xs text-dim">Valeur non modifiable</span>;
}

function DocumentEditor({ document }: { document: EditableDocument }) {
  const [state, action] = useActionState<ActionState, FormData>(saveSiteDocument, {});
  const [draft, setDraft] = useState<Json>(() => clone(document.value));
  const [jsonText, setJsonText] = useState(() => JSON.stringify(document.value, null, 2));
  const [advanced, setAdvanced] = useState(false);
  const [localError, setLocalError] = useState("");
  const sections = isRecord(draft) ? Object.keys(draft) : [];
  const [section, setSection] = useState(sections[0] ?? "");
  const current = isRecord(draft) ? draft[section] : undefined;

  function toggleMode() {
    if (advanced) {
      try {
        const parsed = JSON.parse(jsonText) as Json;
        setDraft(parsed);
        setLocalError("");
        setAdvanced(false);
      } catch {
        setLocalError("Le JSON n’est pas valide. Corrige-le avant de revenir aux champs.");
      }
    } else {
      setJsonText(JSON.stringify(draft, null, 2));
      setLocalError("");
      setAdvanced(true);
    }
  }

  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (!advanced) return;
        try {
          JSON.parse(jsonText);
          setLocalError("");
        } catch {
          event.preventDefault();
          setLocalError("Le JSON n’est pas valide. Vérifie les virgules et les accolades.");
        }
      }}
    >
      <input type="hidden" name="document_key" value={document.key} />
      <input type="hidden" name="content" value={advanced ? jsonText : JSON.stringify(draft)} />

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl uppercase">{document.label}</h2>
          <p className="font-mono text-[11px] text-mute">
            Dernière mise à jour :{" "}
            {document.updatedAt ? document.updatedAt.replace("T", " ").slice(0, 16) : "valeurs par défaut du site"}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setDraft(clone(document.value));
              setJsonText(JSON.stringify(document.value, null, 2));
              setLocalError("");
            }}
            className="rounded-full border border-line px-3.5 py-2 text-xs text-mute transition-colors hover:border-accent hover:text-fg"
          >
            Réinitialiser
          </button>
          <button
            type="button"
            onClick={toggleMode}
            className="rounded-full border border-line px-3.5 py-2 text-xs text-mute transition-colors hover:border-accent hover:text-fg"
          >
            {advanced ? "Mode formulaires" : "Mode avancé (JSON)"}
          </button>
        </div>
      </div>

      {advanced ? (
        <Field label="Contenu JSON" hint="Mode avancé : la structure est validée avant publication.">
          <textarea
            value={jsonText}
            onChange={(event) => setJsonText(event.target.value)}
            rows={28}
            spellCheck={false}
            className={`${inputClass} min-h-[28rem] resize-y font-mono text-xs leading-relaxed`}
          />
        </Field>
      ) : (
        <div className="flex flex-col gap-5 md:flex-row">
          <nav className="flex shrink-0 flex-row gap-1.5 overflow-x-auto md:w-52 md:flex-col md:overflow-visible">
            {sections.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setSection(name)}
                className={`shrink-0 rounded-full px-3 py-2 text-left text-xs transition-colors ${
                  section === name ? "bg-accent/20 text-fg" : "text-mute hover:bg-surface-2 hover:text-fg"
                }`}
              >
                {labelFor(name)}
              </button>
            ))}
          </nav>
          <div className="min-w-0 flex-1 rounded-2xl border border-line bg-bg/30 p-4 md:p-5">
            <p className="mb-4 font-mono text-xs uppercase text-dim">{labelFor(section)}</p>
            {current === undefined ? (
              <p className="text-sm text-mute">Aucune valeur dans cette section.</p>
            ) : (
              <ValueEditor
                value={current}
                template={isRecord(document.template) ? document.template[section] : undefined}
                path={[section]}
                onChange={(next) => isRecord(draft) && setDraft({ ...draft, [section]: next })}
              />
            )}
          </div>
        </div>
      )}

      <p className="mt-5 text-xs leading-relaxed text-mute">
        Modifie les champs puis enregistre : le site public est mis à jour immédiatement. Pour ajouter un élément dans
        une liste, utilise « Ajouter un élément ». Si tu crées un identifiant, pense à ajouter son libellé dans les
        textes français et anglais.
      </p>
      <FormError error={localError || state.error} />
      {state.ok && !localError && <p className="mt-4 rounded-xl bg-accent/15 px-4 py-2.5 text-sm">Document publié.</p>}
      <div className="mt-5">
        <SubmitButton pendingLabel="Publication…">Enregistrer et publier</SubmitButton>
      </div>
    </form>
  );
}

export default function ContentDocuments({ documents }: { documents: EditableDocument[] }) {
  const [selected, setSelected] = useState(documents[0]?.key ?? "");
  const document = documents.find((item) => item.key === selected);

  if (!document) return <p className="text-sm text-mute">Aucun document CMS disponible.</p>;

  return (
    <div>
      <label className="mb-5 flex max-w-xl flex-col gap-2 text-sm text-mute">
        Document à modifier
        <select value={selected} onChange={(event) => setSelected(event.target.value)} className={inputClass}>
          {documents.map((item) => (
            <option key={item.key} value={item.key}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
      <DocumentEditor key={document.key} document={document} />
    </div>
  );
}
