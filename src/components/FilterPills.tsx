"use client";

type FilterPillsProps<T extends string> = {
  label: string;
  options: { value: T | "all"; label: string; count: number }[];
  value: T | "all";
  onChange: (value: T | "all") => void;
};

/** Filtre en pastilles, partagé par les espaces Projets et Créations. */
export default function FilterPills<T extends string>({ label, options, value, onChange }: FilterPillsProps<T>) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
              active ? "border-fg bg-fg text-bg" : "border-line text-mute hover:border-fg/40 hover:text-fg"
            }`}
          >
            {option.label}
            <span className={`font-mono text-[11px] ${active ? "text-bg/70" : "text-dim"}`}>{option.count}</span>
          </button>
        );
      })}
    </div>
  );
}
