import Link from "next/link";
import PageTitle, { formatDateTime, StatusBadge } from "@/components/admin/PageTitle";
import { serviceClient } from "@/lib/supabase";

const FILTERS = [
  { value: "", label: "Actifs" },
  { value: "new", label: "Nouveaux" },
  { value: "replied", label: "Répondus" },
  { value: "archived", label: "Archivés" },
];

export default async function MessagesPage({ searchParams }: PageProps<"/admin/messages">) {
  const { status } = await searchParams;
  const filter = typeof status === "string" ? status : "";

  let query = serviceClient()
    .from("messages")
    .select("id,name,email,subject,body,status,created_at")
    .order("created_at", { ascending: false })
    .limit(200);
  query = filter ? query.eq("status", filter) : query.neq("status", "archived");
  const { data: messages } = await query;

  return (
    <>
      <PageTitle title="Messages" command="cat inbox" />

      <div className="mb-5 flex flex-wrap gap-2">
        {FILTERS.map((item) => (
          <Link
            key={item.value}
            href={item.value ? `/admin/messages?status=${item.value}` : "/admin/messages"}
            className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
              filter === item.value ? "bg-fg text-bg" : "border border-line text-mute hover:text-fg"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </div>

      {messages?.length ? (
        <ul className="overflow-hidden rounded-3xl border border-line bg-surface">
          {messages.map((message) => (
            <li key={message.id} className="border-b border-line last:border-b-0">
              <Link
                href={`/admin/messages/${message.id}`}
                className={`grid gap-1 px-5 py-4 transition-colors hover:bg-surface-2 md:grid-cols-[8rem_14rem_1fr_auto] md:items-center md:gap-4 ${
                  message.status === "new" ? "" : "text-fg/80"
                }`}
              >
                <StatusBadge status={message.status} />
                <span className="min-w-0 truncate">
                  <span className={message.status === "new" ? "font-semibold" : ""}>{message.name}</span>
                  <span className="block truncate font-mono text-[11px] text-mute">{message.email}</span>
                </span>
                <span className="min-w-0 truncate text-sm">
                  {message.subject || "Sans sujet"}
                  <span className="text-mute"> · {message.body.slice(0, 120)}</span>
                </span>
                <span className="font-mono text-[11px] text-mute">{formatDateTime(message.created_at)}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-3xl border border-dashed border-line p-10 text-center text-sm text-mute">Aucun message ici.</p>
      )}
    </>
  );
}
