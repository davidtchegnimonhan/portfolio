"use client";

import Link from "next/link";
import { useActionState } from "react";
import {
  saveCertification,
  saveCreation,
  saveEvent,
  savePoem,
  type ActionState,
} from "@/app/admin/actions";
import { Field, FormError, inputClass, SubmitButton } from "./ui";
import UploadField from "./UploadField";

type Row = Record<string, string | number | boolean | null>;

const value = (row: Row | null, key: string) => (row?.[key] ?? "") as string | number;

/**
 * Valeurs affichées : celles de la ligne en base, remplacées par la saisie
 * renvoyée en cas d'erreur (React 19 vide le formulaire après l'action).
 * Une case décochée n'est pas envoyée : son absence vaut « non publié ».
 */
function current(row: Row | null, state: ActionState): Row | null {
  if (!state.values) return row;
  return { ...row, ...state.values, published: state.values.published === "on" };
}

function Shell({
  title,
  editing,
  back,
  error,
  children,
}: {
  title: string;
  editing: boolean;
  back: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-5 md:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-2xl uppercase">{editing ? `Modifier` : `Ajouter`} {title}</h2>
        {editing && (
          <Link href={back} scroll={false} className="font-mono text-xs text-mute hover:text-fg">
            Annuler
          </Link>
        )}
      </div>
      {children}
      <FormError error={error} />
    </div>
  );
}

function Common({ row }: { row: Row | null }) {
  return (
    <div className="grid grid-cols-[1fr_auto] items-end gap-4">
      <Field label="Ordre d’affichage" hint="Plus petit = plus haut.">
        <input name="position" type="number" defaultValue={value(row, "position") || 0} className={inputClass} />
      </Field>
      <label className="flex items-center gap-2 pb-3 text-sm">
        <input name="published" type="checkbox" defaultChecked={row ? Boolean(row.published) : true} className="h-4 w-4 accent-[var(--accent)]" />
        Publié
      </label>
    </div>
  );
}

export function CreationForm({ row }: { row: Row | null }) {
  const [state, action] = useActionState<ActionState, FormData>(saveCreation, {});
  const editing = Boolean(row);
  row = current(row, state);
  return (
    <form action={action} key={String(row?.id ?? "new")}>
      <Shell title="une création" editing={editing} back="/admin/creations" error={state.error}>
        <input type="hidden" name="id" value={value(row, "id")} />
        <UploadField
          label="Visuel (JPEG, PNG, WebP)"
          name="image_path"
          folder="creations"
          accept="image/jpeg,image/png,image/webp,image/avif"
          defaultValue={row?.image_path as string | null}
          withDimensions
          defaultWidth={row?.width as number | null}
          defaultHeight={row?.height as number | null}
        />
        <Field label="Titre">
          <input name="title" required defaultValue={value(row, "title")} className={inputClass} />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Catégorie">
            <select name="category" defaultValue={value(row, "category") || "flyers"} className={inputClass}>
              <option value="flyers">Flyers</option>
              <option value="posters">Affiches</option>
              <option value="branding">Identité visuelle</option>
              <option value="other">Autres supports</option>
            </select>
          </Field>
          <Field label="Année">
            <input name="year" type="number" min={2000} max={2100} defaultValue={value(row, "year")} className={inputClass} />
          </Field>
        </div>
        <Common row={row} />
        <div>
          <SubmitButton>Enregistrer</SubmitButton>
        </div>
      </Shell>
    </form>
  );
}

export function PoemForm({ row }: { row: Row | null }) {
  const [state, action] = useActionState<ActionState, FormData>(savePoem, {});
  const editing = Boolean(row);
  row = current(row, state);
  return (
    <form action={action} key={String(row?.id ?? "new")}>
      <Shell title="un poème" editing={editing} back="/admin/poems" error={state.error}>
        <input type="hidden" name="id" value={value(row, "id")} />
        <div className="grid grid-cols-[1fr_8rem_6rem] gap-4">
          <Field label="Titre">
            <input name="title" required defaultValue={value(row, "title")} className={inputClass} />
          </Field>
          <Field label="Type">
            <select name="kind" defaultValue={value(row, "kind") || "poem"} className={inputClass}>
              <option value="poem">Poème</option>
              <option value="prose">Texte</option>
            </select>
          </Field>
          <Field label="Année">
            <input name="year" type="number" min={1900} max={2100} defaultValue={value(row, "year")} className={inputClass} />
          </Field>
        </div>
        <Field label="Texte" hint="Un vers par ligne, une ligne vide entre deux strophes. **P**ar met une lettre en valeur (acrostiche).">
          <textarea
            name="body"
            required
            rows={14}
            defaultValue={value(row, "body")}
            className={`${inputClass} resize-y font-sans leading-relaxed`}
          />
        </Field>
        <Common row={row ?? { published: false }} />
        <div>
          <SubmitButton>Enregistrer</SubmitButton>
        </div>
      </Shell>
    </form>
  );
}

export function CertificationForm({ row }: { row: Row | null }) {
  const [state, action] = useActionState<ActionState, FormData>(saveCertification, {});
  const editing = Boolean(row);
  row = current(row, state);
  return (
    <form action={action} key={String(row?.id ?? "new")}>
      <Shell title="une certification" editing={editing} back="/admin/certifications" error={state.error}>
        <input type="hidden" name="id" value={value(row, "id")} />
        <Field label="Nom">
          <input name="name" required defaultValue={value(row, "name")} className={inputClass} />
        </Field>
        <Field label="Organisme">
          <input name="issuer" required defaultValue={value(row, "issuer")} className={inputClass} />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Obtenue le">
            <input name="issued_on" type="date" defaultValue={value(row, "issued_on")} className={inputClass} />
          </Field>
          <Field label="Valide jusqu’au">
            <input name="expires_on" type="date" defaultValue={value(row, "expires_on")} className={inputClass} />
          </Field>
        </div>
        <Field label="Identifiant">
          <input name="credential_id" defaultValue={value(row, "credential_id")} className={inputClass} />
        </Field>
        <Field label="Lien de vérification" hint="https://…">
          <input name="verify_url" type="url" defaultValue={value(row, "verify_url")} className={inputClass} />
        </Field>
        <UploadField
          label="Badge (image)"
          name="badge_path"
          folder="certifications"
          accept="image/jpeg,image/png,image/webp"
          defaultValue={row?.badge_path as string | null}
        />
        <UploadField
          label="Certificat (PDF)"
          name="file_path"
          folder="certifications"
          accept="application/pdf"
          defaultValue={row?.file_path as string | null}
        />
        <Common row={row} />
        <div>
          <SubmitButton>Enregistrer</SubmitButton>
        </div>
      </Shell>
    </form>
  );
}

export function EventForm({ row }: { row: Row | null }) {
  const [state, action] = useActionState<ActionState, FormData>(saveEvent, {});
  const editing = Boolean(row);
  row = current(row, state);
  return (
    <form action={action} key={String(row?.id ?? "new")}>
      <Shell title="un événement" editing={editing} back="/admin/events" error={state.error}>
        <input type="hidden" name="id" value={value(row, "id")} />
        <Field label="Titre">
          <input name="title" required defaultValue={value(row, "title")} className={inputClass} />
        </Field>
        <div className="grid grid-cols-3 gap-4">
          <Field label="Type">
            <select name="kind" defaultValue={value(row, "kind") || "hackathon"} className={inputClass}>
              <option value="hackathon">Hackathon</option>
              <option value="competition">Compétition</option>
              <option value="community">Communauté</option>
              <option value="campaign">Campagne</option>
              <option value="association">Association</option>
            </select>
          </Field>
          <Field label="Année">
            <input name="year" type="number" min={2000} max={2100} defaultValue={value(row, "year")} className={inputClass} />
          </Field>
          <Field label="Mois" hint="Facultatif">
            <input name="month" type="number" min={1} max={12} defaultValue={value(row, "month")} className={inputClass} />
          </Field>
        </div>
        <Field label="Organisateur">
          <input name="organizer" defaultValue={value(row, "organizer")} className={inputClass} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Rôle (FR)">
            <input name="role_fr" defaultValue={value(row, "role_fr")} className={inputClass} />
          </Field>
          <Field label="Rôle (EN)">
            <input name="role_en" defaultValue={value(row, "role_en")} className={inputClass} />
          </Field>
          <Field label="Description (FR)">
            <textarea name="description_fr" rows={4} defaultValue={value(row, "description_fr")} className={inputClass} />
          </Field>
          <Field label="Description (EN)">
            <textarea name="description_en" rows={4} defaultValue={value(row, "description_en")} className={inputClass} />
          </Field>
        </div>
        <Field label="Lien (publication, article)" hint="https://…">
          <input name="link" type="url" defaultValue={value(row, "link")} className={inputClass} />
        </Field>
        <UploadField
          label="Photo"
          name="photo_path"
          folder="events"
          accept="image/jpeg,image/png,image/webp"
          defaultValue={row?.photo_path as string | null}
        />
        <Common row={row} />
        <div>
          <SubmitButton>Enregistrer</SubmitButton>
        </div>
      </Shell>
    </form>
  );
}
