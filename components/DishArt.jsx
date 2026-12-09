import Image from "next/image";

/**
 * Shows the dish photo if one exists, otherwise a top-down illustration
 * (steamer basket, bowl, plate or cup) coloured to match the dish.
 */

// small seeded random so every dish gets its own (stable) layout
function rng(seed) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

function variantFor(dish) {
  if (dish.art) return dish.art;
  if (/wonton in chili oil|wonton soup/i.test(dish.name)) return "bowl";
  if (dish.category === "appetizers") return /crispy|tempura|rangoon|fish cake/i.test(dish.name) ? "plate" : "basket";
  if (["soups", "rice-noodles", "desserts"].includes(dish.category)) return "bowl";
  if (dish.category === "drinks") return "cup";
  return "plate";
}

function paletteFor(dish) {
  const n = dish.name.toLowerCase();
  if (dish.category === "drinks") return { liquid: n.includes("thai") ? "#e39b52" : "#c9483b", piece: "#fff", accent: "#7fd1c7" };
  if (dish.category === "desserts") return { liquid: "#f4ecdc", piece: n.includes("brownie") ? "#4a2412" : "#c8243b", accent: "#e8c07a" };
  if (dish.spice === "hot") return { liquid: "#a8201a", piece: "#d8572a", accent: "#2f7a3a" };
  if (dish.spice === "mild") return { liquid: "#d0601f", piece: "#f2a65a", accent: "#3f8f4a" };
  if (dish.veg) return { liquid: "#8a6a2c", piece: "#6fa34f", accent: "#d9e88a" };
  if (/prawn|seafood|crab|fish|calamari|hargao/.test(n)) return { liquid: "#c46a2c", piece: "#f39a72", accent: "#3f8f4a" };
  if (/beef/.test(n)) return { liquid: "#5a2a12", piece: "#7a3a1c", accent: "#3f8f4a" };
  return { liquid: "#7a4316", piece: "#e0a050", accent: "#3f8f4a" };
}

function Basket({ r, p, translucent }) {
  const count = 4 + Math.floor(r() * 2);
  const items = Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2 + r() * 0.4;
    const dist = count === 5 && i === 0 ? 0 : 34;
    return { x: 100 + Math.cos(a) * dist, y: 100 + Math.sin(a) * dist, rot: r() * 360 };
  });
  return (
    <>
      <circle cx="100" cy="100" r="96" fill="#b8874a" />
      <circle cx="100" cy="100" r="88" fill="#d9ad6f" />
      {Array.from({ length: 18 }, (_, i) => (
        <line key={i} x1="100" y1="100" x2={100 + Math.cos(i / 2.86) * 88} y2={100 + Math.sin(i / 2.86) * 88} stroke="#c29357" strokeWidth="1.2" />
      ))}
      <circle cx="100" cy="100" r="76" fill="#f3e6c8" />
      {items.map((it, i) => (
        <g key={i} transform={`translate(${it.x} ${it.y}) rotate(${it.rot})`}>
          <circle r="22" fill={translucent ? "#f7efe6" : "#fbf4e8"} stroke="#e6d6bd" strokeWidth="1.5" />
          {translucent && <circle r="13" fill={p.piece} opacity="0.45" />}
          <path d="M-14 -4 Q0 -12 14 -4 M-12 2 Q0 -6 12 2 M-9 8 Q0 2 9 8" stroke="#e2cfb3" strokeWidth="1.6" fill="none" />
          <circle r="3" cy="-1" fill="#e6d6bd" />
        </g>
      ))}
    </>
  );
}

function Bowl({ r, p, dish, shine }) {
  const noodles = /noodle/i.test(dish.name);
  const rice = /rice/i.test(dish.name) && !noodles && !/rubies/i.test(dish.name);
  const wonton = /wonton/i.test(dish.name);
  const base = rice ? (dish.spice ? "#e2a24c" : "#ecd08a") : p.liquid;
  return (
    <>
      <circle cx="100" cy="100" r="96" fill="#f8f3ea" />
      <circle cx="100" cy="100" r="96" fill="none" stroke="#eb3e74" strokeWidth="5" strokeDasharray="10 6" />
      <circle cx="100" cy="100" r="80" fill={base} />
      <circle cx="100" cy="100" r="80" fill={`url(#${shine})`} />
      {noodles &&
        Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d={`M${45 + r() * 20} ${60 + i * 9} q20 ${-12 + r() * 6} 40 0 t40 0 t20 0`}
            stroke="#f2d79a"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
            opacity="0.95"
          />
        ))}
      {rice &&
        Array.from({ length: 70 }, (_, i) => {
          const a = r() * Math.PI * 2;
          const d = Math.sqrt(r()) * 70;
          return <ellipse key={i} cx={100 + Math.cos(a) * d} cy={100 + Math.sin(a) * d} rx="4" ry="2" transform={`rotate(${r() * 180} ${100 + Math.cos(a) * d} ${100 + Math.sin(a) * d})`} fill="#f7e7a8" />;
        })}
      {wonton
        ? Array.from({ length: 5 }, (_, i) => {
            const a = (i / 5) * Math.PI * 2 + r();
            const x = 100 + Math.cos(a) * 36;
            const y = 100 + Math.sin(a) * 36;
            return (
              <g key={i} transform={`translate(${x} ${y}) rotate(${r() * 360})`}>
                <path d="M-20 4 Q-14 -18 0 -16 Q14 -18 20 4 Q8 14 0 8 Q-8 14 -20 4Z" fill="#f6ead6" stroke="#e0caa8" strokeWidth="1.2" />
                <circle r="7" cy="-3" fill="#e9c9a0" opacity="0.7" />
              </g>
            );
          })
        : Array.from({ length: 6 }, (_, i) => (
            <circle key={i} cx={70 + r() * 60} cy={70 + r() * 60} r={7 + r() * 5} fill={p.piece} stroke="rgb(0 0 0 / .12)" />
          ))}
      {Array.from({ length: 14 }, (_, i) => {
        const x = 60 + r() * 80;
        const y = 60 + r() * 80;
        return <rect key={i} x={x} y={y} width="5" height="3" rx="1" fill={p.accent} transform={`rotate(${r() * 90} ${x} ${y})`} />;
      })}
    </>
  );
}

function Plate({ r, p }) {
  return (
    <>
      <circle cx="100" cy="100" r="96" fill="#fbf7f0" />
      <circle cx="100" cy="100" r="78" fill="#f2ebdf" />
      <path d="M50 105 Q60 55 105 52 Q150 55 152 100 Q148 148 100 150 Q55 148 50 105Z" fill={p.liquid} opacity="0.9" />
      {Array.from({ length: 9 }, (_, i) => {
        const x = 64 + r() * 62;
        const y = 64 + r() * 62;
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={16 + r() * 10}
            height={11 + r() * 6}
            rx="6"
            fill={p.piece}
            stroke="rgb(0 0 0 / .15)"
            transform={`rotate(${r() * 180} ${x + 10} ${y + 7})`}
          />
        );
      })}
      {Array.from({ length: 10 }, (_, i) => (
        <circle key={i} cx={60 + r() * 80} cy={60 + r() * 80} r="2.2" fill={p.accent} />
      ))}
      {Array.from({ length: 16 }, (_, i) => (
        <ellipse key={i} cx={60 + r() * 80} cy={60 + r() * 80} rx="1.6" ry="1" fill="#fff6dc" />
      ))}
    </>
  );
}

function Cup({ p, shine }) {
  return (
    <>
      <circle cx="100" cy="100" r="96" fill="#fbf7f0" />
      <circle cx="100" cy="100" r="64" fill="#e9e1d4" />
      <circle cx="100" cy="100" r="56" fill={p.liquid} />
      <circle cx="100" cy="100" r="56" fill={`url(#${shine})`} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={78 + i * 11} y={82 + (i % 2) * 14} width="16" height="16" rx="3" fill="#fff" opacity="0.55" />
      ))}
      <circle cx="128" cy="78" r="8" fill={p.accent} />
      <rect x="140" y="40" width="6" height="70" rx="3" fill="#eb3e74" transform="rotate(30 143 75)" />
    </>
  );
}

export default function DishArt({ dish, size = 320, className, priority = false }) {
  if (dish.image) {
    const ring = Math.max(3, Math.round(size * 0.035));
    return (
      <Image
        src={dish.image}
        alt={dish.name}
        width={size}
        height={size}
        sizes={`${size}px`}
        className={className}
        data-photo=""
        style={{
          borderRadius: "50%",
          objectFit: "cover",
          aspectRatio: "1",
          border: `${ring}px solid #ffffff`,
          boxSizing: "border-box",
        }}
        priority={priority}
      />
    );
  }

  const r = rng(dish.slug || dish.name);
  const p = paletteFor(dish);
  const v = variantFor(dish);
  const shine = `shine-${dish.slug || "dish"}`;

  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} role="img" aria-label={dish.name}>
      <defs>
        <radialGradient id={shine} cx="35%" cy="30%" r="70%">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {v === "basket" && <Basket r={r} p={p} translucent={/hargao|prawn/i.test(dish.name)} />}
      {v === "bowl" && <Bowl r={r} p={p} dish={dish} shine={shine} />}
      {v === "plate" && <Plate r={r} p={p} />}
      {v === "cup" && <Cup p={p} shine={shine} />}
    </svg>
  );
}
