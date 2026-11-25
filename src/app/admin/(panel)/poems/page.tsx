import ContentList from "@/components/admin/ContentList";
import { PoemForm } from "@/components/admin/forms";
import PageTitle from "@/components/admin/PageTitle";
import { serviceClient } from "@/lib/supabase";

export default async function PoemsAdmin({ searchParams }: PageProps<"/admin/poems">) {
  const { edit, saved } = await searchParams;
  const { data } = await serviceClient()
    .from("poems")
    .select("*")
    .order("position", { ascending: true, nullsFirst: false })
    .order("created_at", { ascending: false, nullsFirst: false });
  const rows = data ?? [];
  const editing = typeof edit === "string" ? rows.find((row) => row.id === edit) ?? null : null;

  return (
    <>
      <PageTitle title="Poèmes" command="ls poems/">
        {saved && <p className="rounded-full bg-accent/15 px-4 py-1.5 text-sm">Enregistré, le site est à jour.</p>}
      </PageTitle>
      <div className="grid items-start gap-5 xl:grid-cols-[1fr_30rem]">
        <ContentList
          table="poems"
          editing={editing?.id}
          items={rows.map((row) => ({ id: row.id, title: row.title, meta: [row.kind === "prose" ? "Texte" : "Poème", row.year, `${row.body.split("\n").length} lignes`].filter(Boolean).join(" · "), published: row.published }))}
        />
        <div className="xl:sticky xl:top-10">
          <PoemForm key={editing?.id ?? "new"} row={editing} />
        </div>
      </div>
    </>
  );
}
