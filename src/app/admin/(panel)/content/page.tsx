import PageTitle from "@/components/admin/PageTitle";
import ContentDocuments, { type EditableDocument } from "@/components/admin/ContentDocuments";
import { CMS_DOCUMENTS } from "@/content/cms-documents";
import { serviceClient } from "@/lib/supabase";

const LABELS = {
  site_data: "Données des sections",
  dictionary_fr: "Textes français",
  dictionary_en: "Textes anglais",
  cv_contact: "Coordonnées du CV",
  cv_fr: "CV français",
  cv_en: "CV anglais",
} as const;

export default async function ContentPage() {
  const { data, error } = await serviceClient()
    .from("site_documents")
    .select("document_key,content,updated_at");
  if (error) throw new Error(`Chargement des documents éditoriaux impossible : ${error.message}`);

  const saved = new Map((data ?? []).map((document) => [document.document_key, document]));
  const documents: EditableDocument[] = Object.entries(CMS_DOCUMENTS).map(([key, fallback]) => {
    const stored = saved.get(key);
    return {
      key,
      label: LABELS[key as keyof typeof LABELS],
      value: (stored?.content ?? fallback) as EditableDocument["value"],
      template: fallback as EditableDocument["template"],
      updatedAt: stored?.updated_at ?? null,
    };
  });

  return (
    <>
      <PageTitle title="Contenus du site" command="edit content" />
      <div className="mb-6 max-w-3xl rounded-2xl border border-line bg-surface p-4 text-sm leading-relaxed text-mute">
        Modifie les informations du site avec des champs simples : choisis un document puis une section. Les listes
        acceptent l’ajout et la suppression d’éléments. Un mode avancé reste disponible pour les utilisateurs à l’aise
        avec le JSON. Les changements sont validés avant publication.
      </div>
      <section className="rounded-3xl border border-line bg-surface p-5 md:p-7">
        <ContentDocuments documents={documents} />
      </section>
    </>
  );
}
