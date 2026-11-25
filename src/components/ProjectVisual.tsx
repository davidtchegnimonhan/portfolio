import type { ProjectVisual as Kind } from "@/content/data";

/**
 * Pas de captures d'écran : chaque projet est évoqué par un schéma de ce qu'il
 * manipule (journaux, boutique, supervision, secrets, carte, widgets), dessiné dans
 * la palette du site.
 */

const stroke = "var(--fg)";

function Soc() {
  const rows = [62, 88, 40, 74, 55, 91, 36, 68, 80, 47, 70];
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
      {rows.map((w, i) => {
        const y = 34 + i * 21;
        const alert = i === 5;
        return (
          <g key={i} opacity={alert ? 1 : 0.28}>
            <rect x="32" y={y} width="30" height="5" fill={stroke} opacity="0.6" />
            <rect x="72" y={y} width={w * 2.4} height="5" fill={alert ? stroke : "none"} stroke={stroke} strokeWidth={alert ? 0 : 1} />
          </g>
        );
      })}
      <rect x="24" y="137" width="352" height="23" fill="none" stroke={stroke} strokeWidth="1" />
      <text x="372" y="131" textAnchor="end" fill={stroke} fontSize="9" letterSpacing="2">
        ALERTE · FORCE BRUTE
      </text>
      {[18, 26, 14, 40, 64, 30, 22].map((h, i) => (
        <rect key={i} x={286 + i * 12} y={276 - h} width="7" height={h} fill={stroke} opacity={i === 4 ? 1 : 0.35} />
      ))}
    </svg>
  );
}

function Shop() {
  const shirt = "M-18 -22 l-14 8 l6 12 l8 -4 v32 h36 v-32 l8 4 l6 -12 l-14 -8 q-8 8 -18 0 z";
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${40 + i * 112} 56)`}>
          <rect width="96" height="128" fill="none" stroke={stroke} opacity={i === 1 ? 0.9 : 0.25} />
          <path d={shirt} transform="translate(48 58)" fill={i === 1 ? stroke : "none"} stroke={stroke} opacity={i === 1 ? 1 : 0.4} />
          <rect x="12" y="104" width={i === 1 ? 44 : 32} height="4" fill={stroke} opacity="0.5" />
        </g>
      ))}
      <rect x="40" y="214" width="320" height="30" fill="none" stroke={stroke} opacity="0.4" />
      <text x="56" y="233" fill={stroke} fontSize="9" letterSpacing="2">
        PAYER · MOBILE MONEY
      </text>
      <circle cx="342" cy="229" r="5" fill={stroke} />
    </svg>
  );
}

function Company() {
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
      {[110, 80, 50].map((r, i) => (
        <circle key={r} cx="200" cy="150" r={r} fill="none" stroke={stroke} opacity={0.12 + i * 0.1} />
      ))}
      <line x1="200" y1="150" x2="278" y2="72" stroke={stroke} opacity="0.5" />
      <path d="M200 112 l30 12 v24 q0 26 -30 40 q-30 -14 -30 -40 v-24 z" fill="none" stroke={stroke} strokeWidth="1.5" />
      <path d="M187 150 l9 9 l18 -20" fill="none" stroke={stroke} strokeWidth="1.5" />
      <circle cx="262" cy="96" r="3.5" fill={stroke} />
      <circle cx="118" cy="190" r="2.5" fill={stroke} opacity="0.5" />
      <path d="M24 262 h96 l10 -18 l12 30 l10 -12 h224" fill="none" stroke={stroke} opacity="0.6" />
      <text x="376" y="36" textAnchor="end" fill={stroke} fontSize="9" letterSpacing="2" opacity="0.7">
        SOC · 24/7
      </text>
    </svg>
  );
}

function Password() {
  const glyphs = "k7#Qm!2xV";
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
      {glyphs.split("").map((c, i) => (
        <g key={i}>
          <rect x={34 + i * 37} y="92" width="31" height="46" fill="none" stroke={stroke} opacity={i < 6 ? 0.5 : 0.18} />
          <text
            x={49.5 + i * 37}
            y="123"
            textAnchor="middle"
            fill={stroke}
            fontSize="20"
            opacity={i < 6 ? 1 : 0.3}
            style={{ fontFamily: "ui-monospace, monospace" }}
          >
            {i < 6 ? c : "•"}
          </text>
        </g>
      ))}
      {Array.from({ length: 16 }, (_, i) => (
        <rect key={i} x={34 + i * 21} y="182" width="15" height="6" fill={stroke} opacity={i < 12 ? 0.9 : 0.15} />
      ))}
      <text x="34" y="214" fill={stroke} fontSize="9" letterSpacing="2" opacity="0.7">
        ENTROPIE · 94 BITS
      </text>
      <text x="366" y="214" textAnchor="end" fill={stroke} fontSize="9" letterSpacing="2" opacity="0.7">
        LONGUEUR · 20
      </text>
    </svg>
  );
}

function Zappy() {
  const cols = 12;
  const rows = 8;
  const players = new Set(["3-2", "8-5", "5-6"]);
  const food = new Set(["1-1", "4-4", "10-2", "7-1", "2-6", "9-7", "11-4", "6-3"]);
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
      {Array.from({ length: cols * rows }, (_, n) => {
        const x = n % cols;
        const y = Math.floor(n / cols);
        const key = `${x}-${y}`;
        const px = 32 + x * 28;
        const py = 38 + y * 28;
        return (
          <g key={key}>
            <rect x={px} y={py} width="26" height="26" fill="none" stroke={stroke} opacity="0.14" />
            {players.has(key) && <rect x={px + 6} y={py + 6} width="14" height="14" fill={stroke} />}
            {food.has(key) && <circle cx={px + 13} cy={py + 13} r="2.5" fill={stroke} opacity="0.6" />}
          </g>
        );
      })}
      <path d="M 129 107 H 185 V 191 H 269" fill="none" stroke={stroke} strokeDasharray="3 4" opacity="0.7" />
    </svg>
  );
}

function MapPins() {
  const pins = [
    { x: 120, y: 110, r: 4 },
    { x: 250, y: 90, r: 4 },
    { x: 300, y: 200, r: 4 },
    { x: 170, y: 210, r: 7 },
  ];
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M -10 ${70 + i * 34} C 90 ${30 + i * 40}, 190 ${120 + i * 22}, 410 ${50 + i * 38}`}
          fill="none"
          stroke={stroke}
          opacity={0.1 + i * 0.03}
        />
      ))}
      {pins.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r={p.r * 3.5} fill="none" stroke={stroke} opacity="0.3" />
          <circle cx={p.x} cy={p.y} r={p.r} fill={stroke} />
        </g>
      ))}
      <line x1="170" y1="210" x2="250" y2="90" stroke={stroke} strokeDasharray="2 4" opacity="0.6" />
      <text x="186" y="246" fill={stroke} fontSize="9" letterSpacing="2">
        OFFRE · 2,4 KM
      </text>
    </svg>
  );
}

function Dashboard() {
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
      <rect x="32" y="36" width="200" height="120" fill="none" stroke={stroke} opacity="0.35" />
      <path d="M48 132 L84 104 L116 116 L152 72 L184 88 L216 56" fill="none" stroke={stroke} strokeWidth="1.5" />
      <rect x="244" y="36" width="124" height="120" fill="none" stroke={stroke} opacity="0.35" />
      <circle cx="306" cy="96" r="32" fill="none" stroke={stroke} opacity="0.2" strokeWidth="8" />
      <circle
        cx="306"
        cy="96"
        r="32"
        fill="none"
        stroke={stroke}
        strokeWidth="8"
        strokeDasharray="140 201"
        transform="rotate(-90 306 96)"
      />
      <rect x="32" y="168" width="124" height="96" fill={stroke} />
      <text x="48" y="238" fill="var(--bg)" fontSize="44" style={{ fontFamily: "var(--font-anton)" }}>
        24°
      </text>
      <rect x="168" y="168" width="200" height="96" fill="none" stroke={stroke} opacity="0.35" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x="184" y={186 + i * 24} width={[150, 110, 130][i]} height="6" fill={stroke} opacity={0.5 - i * 0.12} />
      ))}
    </svg>
  );
}

function Platform() {
  const kpis = [64, 38, 82];
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
      {/* Colonne de navigation */}
      <rect x="24" y="28" width="52" height="244" fill="none" stroke={stroke} opacity="0.25" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="34" y={46 + i * 22} width={i === 1 ? 32 : 22} height="5" fill={stroke} opacity={i === 1 ? 0.9 : 0.3} />
      ))}
      {/* Indicateurs */}
      {kpis.map((value, i) => (
        <g key={i}>
          <rect x={92 + i * 100} y="28" width="88" height="62" fill="none" stroke={stroke} opacity="0.35" />
          <rect x={104 + i * 100} y="44" width="30" height="4" fill={stroke} opacity="0.4" />
          <text x={104 + i * 100} y="78" fill={stroke} fontSize="26" style={{ fontFamily: "var(--font-anton)" }}>
            {value}%
          </text>
        </g>
      ))}
      {/* Suivi des activités dans le temps */}
      <rect x="92" y="104" width="188" height="92" fill="none" stroke={stroke} opacity="0.35" />
      <path d="M104 178 L134 158 L164 166 L194 132 L224 142 L254 116" fill="none" stroke={stroke} strokeWidth="1.5" />
      {/* Colonnes de prospects */}
      <rect x="292" y="104" width="84" height="92" fill="none" stroke={stroke} opacity="0.35" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x="302" y={118 + i * 18} width={[62, 48, 56, 36][i]} height="8" fill={stroke} opacity={0.45 - i * 0.08} />
      ))}
      {/* Zones commerciales */}
      <rect x="92" y="210" width="284" height="62" fill="none" stroke={stroke} opacity="0.35" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={106 + i * 46} y={222 + (i % 2) * 12} width="34" height="28" fill={stroke} opacity={i === 2 ? 0.8 : 0.18} />
      ))}
    </svg>
  );
}

export default function ProjectVisual({ kind }: { kind: Kind }) {
  switch (kind) {
    case "soc":
      return <Soc />;
    case "shop":
      return <Shop />;
    case "company":
      return <Company />;
    case "password":
      return <Password />;
    case "zappy":
      return <Zappy />;
    case "map":
      return <MapPins />;
    case "dashboard":
      return <Dashboard />;
    case "platform":
      return <Platform />;
  }
}
