"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useTable } from "@/lib/useTable";
import { formatPrice } from "@/data/menu";
import TableStage from "./TableStage";
import TableSummary from "./TableSummary";
import DishPicker from "./DishPicker";
import styles from "./TableBuilder.module.css";

export default function TableBuilder({ categories, items, loggedIn = false }) {
  const table = useTable(items);

  return (
    <>
      <section className={styles.top}>
        <div className={`container ${styles.grid}`}>
          <div className={styles.stageCol}>
            <TableStage rows={table.rows} guests={table.guests} onRemove={table.remove} />
            <p className={styles.hint}>Tap a plate on the table to remove one.</p>
          </div>
          <TableSummary table={table} loggedIn={loggedIn} />
        </div>
      </section>

      <div className="container">
        <DishPicker categories={categories} items={items} lines={table.lines} onAdd={table.add} onRemove={table.remove} />
      </div>

      {/* phone: floating total that jumps to the summary */}
      <AnimatePresence>
        {table.count > 0 && (
          <motion.a
            href="#your-table"
            className={styles.float}
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            transition={{ type: "spring", stiffness: 200, damping: 24 }}
          >
            <span>
              {table.count} {table.count === 1 ? "dish" : "dishes"} · {table.guests} guests
            </span>
            <strong>{formatPrice(table.total)} →</strong>
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
