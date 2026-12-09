"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import DishArt from "@/components/DishArt";
import { formatPrice } from "@/data/menu";
import styles from "./DishPicker.module.css";

export default function DishPicker({ categories, items, lines, onAdd, onRemove }) {
  const [cat, setCat] = useState("featured");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return items.filter((d) => {
      if (s) return d.name.toLowerCase().includes(s);
      return cat === "featured" ? d.featured : d.category === cat;
    });
  }, [items, cat, q]);

  return (
    <section className={styles.picker} aria-label="Pick dishes">
      <div className={styles.top}>
        <div className={styles.tabs} role="tablist">
          {[{ id: "featured", name: "★ Signatures" }, ...categories].map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={!q && cat === c.id}
              className={!q && cat === c.id ? styles.on : undefined}
              onClick={() => {
                setCat(c.id);
                setQ("");
              }}
            >
              {c.name}
            </button>
          ))}
        </div>
        <input
          className={styles.search}
          type="search"
          placeholder="Find a dish…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Find a dish"
        />
      </div>

      <motion.ul layout className={styles.grid}>
        {list.map((d) => {
          const qty = lines[d.slug] || 0;
          return (
            <motion.li key={d.slug} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className={`${styles.tile} ${qty ? styles.picked : ""}`}>
              <button className={styles.art} onClick={() => onAdd(d.slug)} aria-label={`Add ${d.name}`}>
                <DishArt dish={d} size={120} />
                {qty > 0 && <span className={styles.badge}>{qty}</span>}
              </button>
              <h3>{d.name}</h3>
              <span className={styles.price}>
                {formatPrice(d.price)}
                {d.pieces ? <small> · {d.pieces} pcs</small> : null}
              </span>
              {qty ? (
                <div className={styles.ctl}>
                  <button onClick={() => onRemove(d.slug)} aria-label={`One less ${d.name}`}>
                    −
                  </button>
                  <span>{qty}</span>
                  <button onClick={() => onAdd(d.slug)} aria-label={`One more ${d.name}`}>
                    +
                  </button>
                </div>
              ) : (
                <button className={styles.add} onClick={() => onAdd(d.slug)}>
                  Add to table
                </button>
              )}
            </motion.li>
          );
        })}
        {list.length === 0 && <li className={styles.none}>No dishes match “{q}”.</li>}
      </motion.ul>
    </section>
  );
}
