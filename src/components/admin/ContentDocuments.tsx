"use client";

import { useActionState, useState } from "react";
import { saveSiteDocument, type ActionState } from "@/app/admin/actions";
import { Field, FormError, inputClass, SubmitButton } from "./ui";

export type EditableDocument = { key: string; label: string; content: string; updatedAt: string | null };

export default function ContentDocuments({ documents }: { documents: EditableDocument[] }) {
  const [selected, setSelected] = useState(documents[0]?.key ?? "");
  const document = documents.find((item) => item.key === selected);
  const [state, action] = useActionState<ActionState, FormData>(saveSiteDocument, {});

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

      <form key={document.key} action={action} className="flex flex-col gap-4">
        <input type="hidden" name="document_key" value={document.key} />
        <Field label="Contenu JSON" hint="Modifie les valeurs, tableaux et éléments. La structure est validée avant publication.">
          <textarea
            name="content"
            required
            spellCheck={false}
            rows={32}
            defaultValue={
              state.values?.document_key === document.key ? state.values.content : document.content
            }
            className={`${inputClass} min-h-[32rem] resize-y font-mono text-xs leading-relaxed`}
          />
        </Field>
        <p className="text-xs text-mute">
          Données du site : identité, liens, navigation, compétences, parcours, formation, langues, intérêts et projets.
          Dictionnaires FR/EN : textes, libellés, SEO et contenu des sections. CV : coordonnées et contenu PDF.
          Pour un nouvel élément, ajoute aussi son texte dans les dictionnaires. Les identifiants structurants doivent rester cohérents.
        </p>
        <FormError error={state.error} />
        {state.ok && <p className="rounded-xl bg-accent/15 px-4 py-2.5 text-sm">Document publié.</p>}
        <div>
          <SubmitButton pendingLabel="Publication…">Enregistrer et publier</SubmitButton>
        </div>
        <p className="font-mono text-[11px] text-mute">
          Dernière mise à jour : {document.updatedAt ? document.updatedAt.replace("T", " ").slice(0, 16) : "valeurs par défaut du site"}
        </p>
      </form>
    </div>
  );
}
