"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import DishArt from "@/components/DishArt";
import { toggleFavorite } from "@/lib/actions/account";
import { readTable, writeTable } from "@/lib/tableStorage";
import { formatPrice } from "@/data/menu";
import styles from "./Profile.module.css";

export default function Favourites({ favorites, items }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const dishes = favorites.map((s) => items.find((i) => i.slug === s)).filter(Boolean);

  const unheart = (slug) =>
    start(async () => {
      await toggleFavorite(slug);
      router.refresh();
    });

  // drop every favourite onto the table builder (keeps what's already there)
  const addAll = () => {
    const current = readTable() || { lines: {}, guests: 2, branch: "gulshan" };
    const lines = { ...current.lines };
    dishes.forEach((d) => (lines[d.slug] = (lines[d.slug] || 0) + 1));
    writeTable({ ...current, lines });
    router.push("/table");
  };

  if (!dishes.length) {
    return (
      <div className={styles.empty}>
        <span aria-hidden="true">♥</span>
        <h3>No favourites yet</h3>
        <p>Tap the heart on any dish in the menu to keep it here.</p>
        <Link href="/menu" className="btn btn-primary">
          Browse the menu
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className={styles.favBar}>
        <p>
          {dishes.length} favourite {dishes.length === 1 ? "dish" : "dishes"}
        </p>
        <button className="btn btn-primary" onClick={addAll}>
          Add all to a table →
        </button>
      </div>
      <ul className={styles.favs}>
        <AnimatePresence initial={false}>
          {dishes.map((d) => (
            <motion.li key={d.slug} layout exit={{ opacity: 0, scale: 0.9 }} className={styles.fav}>
              <DishArt dish={d} size={120} />
              <h3>{d.name}</h3>
              <span>{formatPrice(d.price)}</span>
              <button onClick={() => unheart(d.slug)} disabled={pending} aria-label={`Remove ${d.name} from favourites`} className={styles.heartOn}>
                ♥
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
