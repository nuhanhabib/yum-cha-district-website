"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toggleFavorite } from "@/lib/actions/account";
import { AnimatePresence, motion } from "framer-motion";
import DishArt from "@/components/DishArt";
import { formatPrice } from "@/data/menu";
import styles from "./FullMenu.module.css";

const FILTERS = [
  { id: "featured", label: "★ Signature", test: (d) => d.featured },
  { id: "hot", label: "🌶 Hot", test: (d) => d.spice === "hot" },
  { id: "mild", label: "Mild", test: (d) => d.spice === "mild" },
  { id: "veg", label: "Veg", test: (d) => d.veg },
];

export default function FullMenu({ categories, items, vatNote, favorites = [], loggedIn = false }) {
  const router = useRouter();
  const [favs, setFavs] = useState(favorites);
  const heart = async (slug) => {
    if (!loggedIn) return router.push("/login?next=/menu");
    // optimistic: flip it now, then sync with the server
    setFavs((f) => (f.includes(slug) ? f.filter((s) => s !== slug) : [...f, slug]));
    const res = await toggleFavorite(slug);
    if (res?.favorites) setFavs(res.favorites);
    else if (res?.error === "signin") router.push("/login?next=/menu");
  };
  const [query, setQuery] = useState("");
  const [active, setActive] = useState([]);
  const [current, setCurrent] = useState(categories[0]?.id);
  const tabsRef = useRef(null);

  const toggle = (id) => setActive((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]));

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((d) => {
      if (q && !`${d.name} ${d.description}`.toLowerCase().includes(q)) return false;
      return active.every((f) => FILTERS.find((x) => x.id === f).test(d));
    });
  }, [items, query, active]);

  const groups = useMemo(
    () => categories.map((c) => ({ ...c, dishes: filtered.filter((d) => d.category === c.id) })).filter((g) => g.dishes.length),
    [categories, filtered]
  );

  // Highlight the tab of the section currently on screen
  useEffect(() => {
    const els = groups.map((g) => document.getElementById(`cat-${g.id}`)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setCurrent(vis[0].target.id.replace("cat-", ""));
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [groups]);

  // keep the active tab visible in the scrollable tab row
  useEffect(() => {
    tabsRef.current?.querySelector(`[data-id="${current}"]`)?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [current]);

  const jump = (id) => {
    const el = document.getElementById(`cat-${id}`);
    if (!el) return;
    const offset = window.innerWidth < 820 ? 190 : 210;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: "smooth" });
  };

  return (
    <div className={styles.menu}>
      <div className={styles.bar}>
        <div className={`container ${styles.barInner}`}>
          <div className={styles.searchRow}>
            <label className={styles.search}>
              <span className="sr-only">Search the menu</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="m20 20-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                placeholder="Search dumplings, prawn, noodles…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <div className={styles.filters}>
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => toggle(f.id)}
                  aria-pressed={active.includes(f.id)}
                  className={active.includes(f.id) ? styles.on : undefined}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <nav className={styles.tabs} ref={tabsRef} aria-label="Menu sections">
            {groups.map((g) => (
              <button key={g.id} data-id={g.id} onClick={() => jump(g.id)} className={current === g.id ? styles.tabOn : undefined}>
                {g.name}
                <small>{g.dishes.length}</small>
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="container">
        {groups.length === 0 && (
          <div className={styles.empty}>
            <span aria-hidden="true">🥟</span>
            <h3>Nothing matches that</h3>
            <p>Try another word or clear the filters.</p>
            <button
              className="btn btn-dark"
              onClick={() => {
                setQuery("");
                setActive([]);
              }}
            >
              Clear all
            </button>
          </div>
        )}

        {groups.map((g) => (
          <section key={g.id} id={`cat-${g.id}`} className={styles.group}>
            <header className={styles.groupHead}>
              <span className={styles.zh} aria-hidden="true">
                {g.zh}
              </span>
              <div>
                <h2>{g.name}</h2>
                <p>{g.blurb}</p>
              </div>
            </header>

            <motion.ul layout className={styles.grid}>
              <AnimatePresence initial={false}>
                {g.dishes.map((d) => (
                  <motion.li
                    key={d.slug}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                    className={styles.item}
                  >
                    <button
                      className={`${styles.heart} ${favs.includes(d.slug) ? styles.hearted : ""}`}
                      onClick={() => heart(d.slug)}
                      aria-pressed={favs.includes(d.slug)}
                      aria-label={favs.includes(d.slug) ? `Remove ${d.name} from favourites` : `Add ${d.name} to favourites`}
                    >
                      {favs.includes(d.slug) ? "♥" : "♡"}
                    </button>
                    <div className={styles.thumb}>
                      <DishArt dish={d} size={84} />
                    </div>
                    <div className={styles.body}>
                      <div className={styles.top}>
                        <h3>{d.name}</h3>
                        <span className={styles.price}>{formatPrice(d.price)}</span>
                      </div>
                      {d.description && <p>{d.description}</p>}
                      <div className={styles.tags}>
                        {d.pieces && <span className="chip">{d.pieces} pcs</span>}
                        {d.featured && <span className="chip chip-star">★ Signature</span>}
                        {d.spice === "hot" && <span className="chip chip-hot">🌶 Hot</span>}
                        {d.spice === "mild" && <span className="chip chip-mild">Mild</span>}
                        {d.veg && <span className="chip chip-veg">Veg</span>}
                      </div>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          </section>
        ))}

        <p className={styles.vat}>{vatNote}</p>
      </div>
    </div>
  );
}
