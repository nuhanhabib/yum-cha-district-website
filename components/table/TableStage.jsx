"use client";

import { AnimatePresence, motion } from "framer-motion";
import DishArt from "@/components/DishArt";
import styles from "./TableStage.module.css";

// Where each plate sits on the table (percent of table size, from centre)
function layout(n) {
  if (n <= 1) return [{ r: 0, a: 0, s: 30 }];
  if (n <= 7) return Array.from({ length: n }, (_, i) => ({ r: 27, a: (i / n) * 360 - 90, s: n <= 4 ? 26 : 22 }));
  const outer = Math.min(n - 1, 10);
  const pos = Array.from({ length: outer }, (_, i) => ({ r: 32, a: (i / outer) * 360 - 90, s: 18 }));
  const inner = n - outer;
  return pos.concat(
    Array.from({ length: inner }, (_, i) => ({ r: inner === 1 ? 0 : 12, a: (i / inner) * 360 - 90, s: inner === 1 ? 20 : 15 }))
  );
}

export default function TableStage({ rows, guests, onRemove }) {
  const spots = layout(rows.length);
  const seats = Math.min(guests, 12);

  return (
    <div className={styles.stage}>
      <div className={styles.table}>
        {/* place settings around the edge, one per guest */}
        {Array.from({ length: seats }, (_, i) => {
          const a = (i / seats) * 360 - 90;
          return (
            <motion.span
              key={`seat-${i}-${seats}`}
              className={styles.seat}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.03 }}
              style={{
                left: `${50 + Math.cos((a * Math.PI) / 180) * 45}%`,
                top: `${50 + Math.sin((a * Math.PI) / 180) * 45}%`,
                rotate: `${a + 90}deg`,
              }}
              aria-hidden="true"
            >
              <i className={styles.bowl} />
              <i className={styles.sticks} />
            </motion.span>
          );
        })}

        {rows.length === 0 && (
          <div className={styles.empty}>
            <span aria-hidden="true">🥢</span>
            <strong>Your table is empty</strong>
            <p>Pick dishes below and watch them land here.</p>
          </div>
        )}

        <AnimatePresence>
          {rows.map((row, i) => {
            const p = spots[i];
            const x = Math.cos((p.a * Math.PI) / 180) * p.r;
            const y = Math.sin((p.a * Math.PI) / 180) * p.r;
            return (
              <motion.button
                key={row.dish.slug}
                layout
                className={styles.plate}
                style={{ width: `${p.s}%` }}
                initial={{ opacity: 0, scale: 0.2, left: "50%", top: "-10%" }}
                animate={{ opacity: 1, scale: 1, left: `${50 + x}%`, top: `${50 + y}%` }}
                exit={{ opacity: 0, scale: 0.2, transition: { duration: 0.25 } }}
                transition={{ type: "spring", stiffness: 160, damping: 18 }}
                onClick={() => onRemove(row.dish.slug)}
                aria-label={`Remove one ${row.dish.name}`}
                title={`${row.dish.name} — click to remove one`}
              >
                <DishArt dish={row.dish} size={160} />
                <AnimatePresence>
                  {row.qty > 1 && (
                    <motion.span
                      key={row.qty}
                      className={styles.qty}
                      initial={{ scale: 1.6 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                    >
                      ×{row.qty}
                    </motion.span>
                  )}
                </AnimatePresence>
                <span className={styles.name}>{row.dish.name}</span>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
