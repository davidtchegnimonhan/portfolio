export default function PageTitle({ title, children, command }: { title: string; command: string; children?: React.ReactNode }) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="font-mono text-xs text-mute">
          <span className="text-accent">~/admin</span> $ {command}
        </p>
        <h1 className="mt-2 font-display text-[clamp(2.4rem,5vw,3.8rem)] uppercase leading-none">{title}</h1>
      </div>
      {children}
    </header>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const labels: Record<string, string> = { new: "nouveau", read: "lu", replied: "répondu", archived: "archivé" };
  const tone: Record<string, string> = {
    new: "bg-accent text-bg",
    read: "bg-surface-2 text-fg",
    replied: "bg-accent/20 text-fg",
    archived: "bg-surface-2 text-mute",
  };
  return <span className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] ${tone[status] ?? tone.read}`}>{labels[status] ?? status}</span>;
}

export const formatDateTime = (value: string) =>
  new Intl.DateTimeFormat("fr", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Porto-Novo" }).format(new Date(value));
