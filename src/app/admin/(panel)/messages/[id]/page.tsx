import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import MessageActions from "@/components/admin/MessageActions";
import PageTitle, { formatDateTime, StatusBadge } from "@/components/admin/PageTitle";
import ReplyForm from "@/components/admin/ReplyForm";
import { serviceClient } from "@/lib/supabase";

export default async function MessagePage({ params }: PageProps<"/admin/messages/[id]">) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();

  const supabase = serviceClient();
  const { data: message } = await supabase.from("messages").select("*").eq("id", id).single();
  if (!message) notFound();

  // Ouvrir un message nouveau le marque comme lu.
  if (message.status === "new") {
    await supabase.from("messages").update({ status: "read" }).eq("id", id);
    message.status = "read";
  }

  const { data: replies } = await supabase
    .from("message_replies")
    .select("id,body,created_at")
    .eq("message_id", id)
    .order("created_at", { ascending: true });

  return (
    <>
      <Link href="/admin/messages" className="mb-6 inline-flex items-center gap-1.5 font-mono text-xs text-mute hover:text-fg">
        <ArrowLeft className="h-3.5 w-3.5" /> Messages
      </Link>
      <PageTitle title={message.subject || "Sans sujet"} command={`open ${id.slice(0, 8)}`}>
        <MessageActions id={id} status={message.status} />
      </PageTitle>

      <div className="grid gap-5 xl:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col gap-4">
          <article className="rounded-3xl border border-line bg-surface p-5 md:p-7">
            <div className="flex flex-wrap items-center gap-3 border-b border-line pb-4">
              <StatusBadge status={message.status} />
              <strong className="font-medium">{message.name}</strong>
              <a href={`mailto:${message.email}`} className="font-mono text-xs text-accent hover:underline">
                {message.email}
              </a>
              <span className="ml-auto font-mono text-[11px] text-mute">
                {formatDateTime(message.created_at)} · {message.locale.toUpperCase()}
              </span>
            </div>
            <p className="mt-5 whitespace-pre-wrap leading-relaxed">{message.body}</p>
          </article>

          {replies?.map((reply) => (
            <article key={reply.id} className="ml-6 rounded-3xl border border-accent/30 bg-accent/5 p-5 md:ml-12">
              <p className="mb-3 font-mono text-[11px] text-mute">Votre réponse · {formatDateTime(reply.created_at)}</p>
              <p className="whitespace-pre-wrap text-sm leading-relaxed">{reply.body}</p>
            </article>
          ))}
        </div>

        <ReplyForm id={id} name={message.name} subject={`Re: ${message.subject || "Votre message"}`} />
      </div>
    </>
  );
}
