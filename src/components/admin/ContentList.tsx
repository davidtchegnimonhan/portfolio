"use client";

import Link from "next/link";
import { Pencil } from "lucide-react";
import { deleteItem, togglePublished } from "@/app/admin/actions";
import { mediaUrl } from "@/lib/media";
import { DeleteButton, PublishToggle } from "./ui";

export type ListItem = {
  id: string;
  title: string;
  meta?: string;
  image?: string | null;
  published: boolean;
};

type Table = "creations" | "poems" | "certifications" | "events";

/** Liste commune aux contenus : aperçu, publication, modification, suppression. */
export default function ContentList({ table, items, editing }: { table: Table; items: ListItem[]; editing?: string }) {
  if (!items.length) {
    return <p className="rounded-3xl border border-dashed border-line p-10 text-center text-sm text-mute">Rien pour l’instant.</p>;
  }

  return (
    <ul className="overflow-hidden rounded-3xl border border-line bg-surface">
      {items.map((item) => {
        const image = mediaUrl(item.image);
        return (
          <li
            key={item.id}
            className={`flex flex-wrap items-center gap-4 border-b border-line px-4 py-3 last:border-b-0 ${
              editing === item.id ? "bg-surface-2" : ""
            }`}
          >
            <div className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-bg font-mono text-[10px] text-dim">
              {image && !image.endsWith(".pdf") ? (
                // eslint-disable-next-line @next/next/no-img-element -- vignette du tableau de bord
                <img src={image} alt="" className="h-full w-full object-cover" />
              ) : (
                item.title.slice(0, 2).toUpperCase()
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{item.title}</p>
              {item.meta && <p className="truncate font-mono text-[11px] text-mute">{item.meta}</p>}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <PublishToggle published={item.published} onToggle={(next) => togglePublished(table, item.id, next)} />
              <Link
                href={`/admin/${table}?edit=${item.id}`}
                scroll={false}
                className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-xs text-mute hover:border-fg/40 hover:text-fg"
              >
                <Pencil className="h-3.5 w-3.5" /> Modifier
              </Link>
              <DeleteButton onDelete={() => deleteItem(table, item.id)} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
