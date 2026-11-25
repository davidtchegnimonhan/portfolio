import Link from "next/link";
import { ExternalLink } from "lucide-react";
import AdminNav from "@/components/admin/AdminNav";
import { ThemeToggle } from "@/components/Controls";
import { getDictionary } from "@/i18n/dictionaries";
import { requireAdmin } from "@/lib/admin";
import { serviceClient } from "@/lib/supabase";
import { signOut } from "../actions";

export default async function PanelLayout({ children }: LayoutProps<"/admin">) {
  const admin = await requireAdmin();
  const { count: unread } = await serviceClient()
    .from("messages")
    .select("id", { count: "exact", head: true })
    .eq("status", "new");

  return (
    <div className="min-h-svh md:grid md:grid-cols-[15rem_1fr]">
      <aside className="flex flex-col gap-6 border-b border-line bg-surface p-4 md:sticky md:top-0 md:h-svh md:border-b-0 md:border-r md:p-5">
        <div className="flex items-center justify-between">
          <Link href="/admin" className="font-display text-2xl">
            DT<span className="text-accent">/</span>admin
          </Link>
          <ThemeToggle ui={(await getDictionary("fr")).ui} />
        </div>
        <AdminNav unread={unread ?? 0} />
        <div className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-[11px] text-mute md:mt-auto md:flex-col">
          <Link href="/fr" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-fg">
            Voir le site <ExternalLink className="h-3 w-3" />
          </Link>
          <span className="truncate">{admin.email}</span>
          <form action={signOut}>
            <button type="submit" className="text-left hover:text-accent">
              Se déconnecter
            </button>
          </form>
        </div>
      </aside>
      <main className="min-w-0 p-5 md:p-10">{children}</main>
    </div>
  );
}
