"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Award, CalendarDays, Feather, Image as ImageIcon, LayoutDashboard, Mail, PencilRuler, ShieldAlert } from "lucide-react";

const ITEMS = [
  { href: "/admin", label: "Vue d’ensemble", icon: LayoutDashboard },
  { href: "/admin/security", label: "Centre SOC", icon: ShieldAlert },
  { href: "/admin/content", label: "Contenus du site", icon: PencilRuler },
  { href: "/admin/messages", label: "Messages", icon: Mail },
  { href: "/admin/creations", label: "Créations", icon: ImageIcon },
  { href: "/admin/poems", label: "Poèmes", icon: Feather },
  { href: "/admin/certifications", label: "Certifications", icon: Award },
  { href: "/admin/events", label: "Événements", icon: CalendarDays },
];

export default function AdminNav({ unread }: { unread: number }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Tableau de bord" className="-mx-1 flex gap-1 overflow-x-auto md:mx-0 md:flex-col">
      {ITEMS.map(({ href, label, icon: Icon }) => {
        const active = href === "/admin" ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex shrink-0 items-center gap-2.5 rounded-full px-3.5 py-2 text-sm transition-colors ${
              active ? "bg-fg text-bg" : "text-mute hover:bg-surface-2 hover:text-fg"
            }`}
          >
            <Icon className="h-4 w-4" strokeWidth={1.5} />
            {label}
            {href === "/admin/messages" && unread > 0 && (
              <span className="ml-auto rounded-full bg-accent px-2 py-0.5 font-mono text-[10px] text-bg">{unread}</span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
