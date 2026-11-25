import ContentList from "@/components/admin/ContentList";
import { EventForm } from "@/components/admin/forms";
import PageTitle from "@/components/admin/PageTitle";
import { serviceClient } from "@/lib/supabase";

export default async function EventsAdmin({ searchParams }: PageProps<"/admin/events">) {
  const { edit, saved } = await searchParams;
  const { data } = await serviceClient()
    .from("events")
    .select("*")
    .order("position", { ascending: true, nullsFirst: false })
    .order("year", { ascending: false, nullsFirst: false });
  const rows = data ?? [];
  const editing = typeof edit === "string" ? rows.find((row) => row.id === edit) ?? null : null;

  return (
    <>
      <PageTitle title="Événements" command="ls events/">
        {saved && <p className="rounded-full bg-accent/15 px-4 py-1.5 text-sm">Enregistré, le site est à jour.</p>}
      </PageTitle>
      <div className="grid items-start gap-5 xl:grid-cols-[1fr_30rem]">
        <ContentList
          table="events"
          editing={editing?.id}
          items={rows.map((row) => ({ id: row.id, title: row.title, meta: [row.role_fr, row.month ? `${row.month}/${row.year}` : row.year].filter(Boolean).join(" · "), image: row.photo_path, published: row.published }))}
        />
        <div className="xl:sticky xl:top-10">
          <EventForm key={editing?.id ?? "new"} row={editing} />
        </div>
      </div>
    </>
  );
}
