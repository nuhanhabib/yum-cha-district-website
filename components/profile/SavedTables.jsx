"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import DishArt from "@/components/DishArt";
import { deleteSavedTable } from "@/lib/actions/account";
import { writeTable } from "@/lib/tableStorage";
import { formatPrice } from "@/data/menu";
import site from "@/lib/site";
import styles from "./Profile.module.css";

export default function SavedTables({ tables, items }) {
  const router = useRouter();
  const [confirm, setConfirm] = useState(null);
  const [pending, start] = useTransition();
  const list = [...tables].reverse();

  const load = (t) => {
    writeTable(t);
    router.push("/table");
  };
  const remove = (id) =>
    start(async () => {
      await deleteSavedTable(id);
      setConfirm(null);
      router.refresh();
    });

  if (!list.length) {
    return (
      <div className={styles.empty}>
        <span aria-hidden="true">🍽️</span>
        <h3>No saved tables yet</h3>
        <p>Build a table, then tap “Save this table” in the summary.</p>
        <Link href="/table" className="btn btn-primary">
          Set a table
        </Link>
      </div>
    );
  }

  return (
    <ul className={styles.tables}>
      <AnimatePresence initial={false}>
        {list.map((t) => {
          const dishes = t.lines.map((l) => ({ ...l, dish: items.find((i) => i.slug === l.slug) })).filter((l) => l.dish);
          const branch = site.branches.find((b) => b.id === t.branch);
          return (
            <motion.li key={t.id} layout exit={{ opacity: 0, scale: 0.95 }} className={styles.tableCard}>
              <div className={styles.tableHead}>
                <div>
                  <h3>{t.name}</h3>
                  <p>
                    {t.guests} guests · {branch?.name}
                    {t.createdAt && ` · ${new Date(t.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}`}
                  </p>
                </div>
                <strong>{formatPrice(t.total)}</strong>
              </div>
              <ul className={styles.tableDishes}>
                {dishes.map((l) => (
                  <li key={l.slug} title={`${l.qty}× ${l.dish.name}`}>
                    <DishArt dish={l.dish} size={56} />
                    {l.qty > 1 && <span>×{l.qty}</span>}
                  </li>
                ))}
              </ul>
              <p className={styles.tableNames}>{dishes.map((l) => `${l.qty}× ${l.dish.name}`).join(", ")}</p>
              <div className={styles.row}>
                <button className="btn btn-primary" onClick={() => load(t)}>
                  Load this table
                </button>
                {confirm === t.id ? (
                  <>
                    <button className={`btn ${styles.danger}`} onClick={() => remove(t.id)} disabled={pending}>
                      {pending ? "Deleting…" : "Yes, delete"}
                    </button>
                    <button className={styles.textBtn} onClick={() => setConfirm(null)}>
                      Cancel
                    </button>
                  </>
                ) : (
                  <button className={styles.textBtn} onClick={() => setConfirm(t.id)}>
                    Delete
                  </button>
                )}
              </div>
            </motion.li>
          );
        })}
      </AnimatePresence>
    </ul>
  );
}
