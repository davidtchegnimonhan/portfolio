import ContentList from "@/components/admin/ContentList";
import { CreationForm } from "@/components/admin/forms";
import PageTitle from "@/components/admin/PageTitle";
import { serviceClient } from "@/lib/supabase";

const CATEGORY: Record<string, string> = { flyers: "Flyers", posters: "Affiches", branding: "Identité visuelle" };
export default async function CreationsAdmin({ searchParams }: PageProps<"/admin/creations">) {
  const { edit, saved } = await searchParams;
  const { data } = await serviceClient()
    .from("creations")
    .select("*")
    .order("position", { ascending: true, nullsFirst: false })
    .order("created_at", { ascending: false, nullsFirst: false });
  const rows = data ?? [];
  const editing = typeof edit === "string" ? rows.find((row) => row.id === edit) ?? null : null;

  return (
    <>
      <PageTitle title="Créations" command="ls creations/">
        {saved && <p className="rounded-full bg-accent/15 px-4 py-1.5 text-sm">Enregistré, le site est à jour.</p>}
      </PageTitle>
      <div className="grid items-start gap-5 xl:grid-cols-[1fr_30rem]">
        <ContentList
          table="creations"
          editing={editing?.id}
          items={rows.map((row) => ({ id: row.id, title: row.title, meta: [CATEGORY[row.category], row.year].filter(Boolean).join(" · "), image: row.image_path, published: row.published }))}
        />
        <div className="xl:sticky xl:top-10">
          <CreationForm key={editing?.id ?? "new"} row={editing} />
        </div>
      </div>
    </>
  );
}
