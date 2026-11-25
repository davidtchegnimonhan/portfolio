"use client";

import { createClient } from "@supabase/supabase-js";
import { useState } from "react";
import { FileText, Loader2, Upload, X } from "lucide-react";
import { createUploadUrl } from "@/app/admin/actions";
import { mediaUrl, MEDIA_BUCKET } from "@/lib/media";

type UploadFieldProps = {
  label: string;
  name: string;
  folder: "creations" | "certifications" | "events";
  accept: string;
  defaultValue?: string | null;
  /** Renseigne aussi les champs cachés `width` et `height` (ratio de la galerie). */
  withDimensions?: boolean;
  defaultWidth?: number | null;
  defaultHeight?: number | null;
};

const readDimensions = (file: File) =>
  new Promise<{ width: number; height: number } | null>((resolve) => {
    if (!file.type.startsWith("image/")) return resolve(null);
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
      URL.revokeObjectURL(url);
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });

/**
 * Le fichier part directement du navigateur vers le stockage, par une URL
 * signée que seul un administrateur peut obtenir. Le formulaire ne reçoit que
 * le chemin du fichier.
 */
export default function UploadField({
  label,
  name,
  folder,
  accept,
  defaultValue,
  withDimensions,
  defaultWidth,
  defaultHeight,
}: UploadFieldProps) {
  const [path, setPath] = useState(defaultValue ?? "");
  const [size, setSize] = useState({ width: defaultWidth ?? null, height: defaultHeight ?? null });
  const [status, setStatus] = useState<{ uploading: boolean; error?: string }>({ uploading: false });
  const url = mediaUrl(path);
  const isPdf = path.toLowerCase().endsWith(".pdf");

  async function onChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setStatus({ uploading: true });

    const signed = await createUploadUrl(folder, file.type);
    if ("error" in signed) return setStatus({ uploading: false, error: signed.error });

    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
    const { error } = await supabase.storage.from(MEDIA_BUCKET).uploadToSignedUrl(signed.path, signed.token, file, {
      contentType: file.type,
    });
    if (error) return setStatus({ uploading: false, error: error.message });

    if (withDimensions) setSize((await readDimensions(file)) ?? { width: null, height: null });
    setPath(signed.path);
    setStatus({ uploading: false });
  }

  return (
    <div className="flex flex-col gap-1.5 text-xs text-mute">
      <span className="font-mono">{label}</span>
      <input type="hidden" name={name} value={path} />
      {withDimensions && (
        <>
          <input type="hidden" name="width" value={size.width ?? ""} />
          <input type="hidden" name="height" value={size.height ?? ""} />
        </>
      )}

      <div className="flex items-center gap-3 rounded-xl border border-dashed border-line bg-bg p-3">
        <div className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-lg bg-surface-2">
          {url && !isPdf ? (
            // eslint-disable-next-line @next/next/no-img-element -- aperçu local, pas d'optimisation utile
            <img src={url} alt="" className="h-full w-full object-cover" />
          ) : url ? (
            <FileText className="h-6 w-6 text-mute" />
          ) : (
            <Upload className="h-5 w-5 text-dim" />
          )}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <span className="truncate font-mono text-[11px] text-dim">{path || "Aucun fichier"}</span>
          <div className="flex flex-wrap gap-2">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1.5 text-fg transition-colors hover:bg-accent hover:text-bg">
              {status.uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
              {status.uploading ? "Envoi…" : path ? "Remplacer" : "Choisir un fichier"}
              <input type="file" accept={accept} className="sr-only" onChange={onChange} disabled={status.uploading} />
            </label>
            {path && (
              <button
                type="button"
                onClick={() => setPath("")}
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-mute hover:text-fg"
              >
                <X className="h-3.5 w-3.5" /> Retirer
              </button>
            )}
          </div>
        </div>
      </div>
      {status.error && <span className="text-[11px] text-red-500">{status.error}</span>}
    </div>
  );
}
