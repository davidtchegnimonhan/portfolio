import ContentList from "@/components/admin/ContentList";
import { CertificationForm } from "@/components/admin/forms";
import PageTitle from "@/components/admin/PageTitle";
import { serviceClient } from "@/lib/supabase";

export default async function CertificationsAdmin({ searchParams }: PageProps<"/admin/certifications">) {
  const { edit, saved } = await searchParams;
  const { data } = await serviceClient()
    .from("certifications")
    .select("*")
    .order("position", { ascending: true, nullsFirst: false })
    .order("issued_on", { ascending: false, nullsFirst: false });
  const rows = data ?? [];
  const editing = typeof edit === "string" ? rows.find((row) => row.id === edit) ?? null : null;

  return (
    <>
      <PageTitle title="Certifications" command="ls certifications/">
        {saved && <p className="rounded-full bg-accent/15 px-4 py-1.5 text-sm">Enregistré, le site est à jour.</p>}
      </PageTitle>
      <div className="grid items-start gap-5 xl:grid-cols-[1fr_30rem]">
        <ContentList
          table="certifications"
          editing={editing?.id}
          items={rows.map((row) => ({ id: row.id, title: row.name, meta: [row.issuer, row.issued_on].filter(Boolean).join(" · "), image: row.badge_path, published: row.published }))}
        />
        <div className="xl:sticky xl:top-10">
          <CertificationForm key={editing?.id ?? "new"} row={editing} />
        </div>
      </div>
    </>
  );
}
