import type { SiteDocument } from "@/content/cms-documents";

/** Monogramme circulaire : initiales au centre, anneau de texte qui tourne lentement. */
export default function Monogram({ className = "", identity }: { className?: string; identity: SiteDocument["identity"] }) {
  const ring = "Cybersécurité · Cotonou · Epitech · ";
  return (
    <div className={`relative aspect-square ${className}`} aria-hidden="true">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-[spin_24s_linear_infinite]">
        <defs>
          <path id="monogram-ring" d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
        </defs>
        <text className="fill-mute text-[8.4px] uppercase" style={{ letterSpacing: "0.2em" }}>
          <textPath href="#monogram-ring">{ring}</textPath>
        </text>
      </svg>
      <div className="absolute inset-[26%] grid place-items-center rounded-full border border-fg/60">
        <span className="font-display text-[clamp(0.9rem,2.2vw,1.35rem)] leading-none tracking-wide">
          {identity.monogram}
        </span>
      </div>
    </div>
  );
}
