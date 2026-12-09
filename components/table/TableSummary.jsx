"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { saveTable } from "@/lib/actions/account";
import { AnimatePresence, motion } from "framer-motion";
import { formatPrice } from "@/data/menu";
import site from "@/lib/site";
import styles from "./TableSummary.module.css";

// Rough guide: ~1.5 food dishes per person makes a full table
function fullness(food, guests) {
  const ratio = food / Math.max(guests * 1.5, 1);
  if (food === 0) return { pct: 0, label: "Start adding dishes" };
  if (ratio < 0.5) return { pct: ratio * 100, label: "A little light" };
  if (ratio < 0.9) return { pct: ratio * 100, label: "Getting there" };
  if (ratio < 1.4) return { pct: Math.min(ratio * 100, 100), label: "Just right" };
  return { pct: 100, label: "That's a feast!" };
}

function buildMessage({ rows, total, guests, branch }) {
  const lines = rows.map((r) => `• ${r.qty}× ${r.dish.name}${r.total != null ? ` — ${formatPrice(r.total)}` : ""}`);
  return [
    `Hi ${site.fullName} (${branch.name})! Here's my table for ${guests}:`,
    "",
    ...lines,
    "",
    `Estimated total: ${formatPrice(total)} (incl. VAT)`,
  ].join("\n");
}

export default function TableSummary({ table, loggedIn }) {
  const { rows, total, count, food, perHead, guests, setGuests, branch, setBranch, add, remove, clearLine, clear } = table;
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(null); // null | "ok" | error message
  const [saving, startSave] = useTransition();
  const b = site.branches.find((x) => x.id === branch) || site.branches[0];
  const meter = fullness(food, guests);
  const message = buildMessage({ rows, total, guests, branch: b });
  const wa = `https://wa.me/${b.phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const save = () =>
    startSave(async () => {
      const res = await saveTable({
        guests,
        branch,
        lines: rows.map((r) => ({ slug: r.dish.slug, qty: r.qty })),
      });
      setSaved(res?.ok ? "ok" : res?.error === "signin" ? "Please sign in again." : res?.error || "Couldn't save.");
      setTimeout(() => setSaved(null), 3000);
    });

  return (
    <aside className={styles.panel} id="your-table" aria-label="Your table">
      <header className={styles.head}>
        <h2>Your table</h2>
        {count > 0 && (
          <button className={styles.clear} onClick={clear}>
            Clear
          </button>
        )}
      </header>

      <div className={styles.guests}>
        <span>Guests</span>
        <div className={styles.stepper}>
          <button onClick={() => setGuests((g) => Math.max(1, g - 1))} aria-label="Fewer guests" disabled={guests <= 1}>
            −
          </button>
          <strong aria-live="polite">{guests}</strong>
          <button onClick={() => setGuests((g) => Math.min(20, g + 1))} aria-label="More guests" disabled={guests >= 20}>
            +
          </button>
        </div>
      </div>

      <ul className={styles.rows}>
        <AnimatePresence initial={false}>
          {rows.map((r) => (
            <motion.li
              key={r.dish.slug}
              layout
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20, height: 0, marginTop: 0, paddingTop: 0, paddingBottom: 0 }}
              transition={{ duration: 0.25 }}
            >
              <div className={styles.rowInfo}>
                <span className={styles.rowName}>{r.dish.name}</span>
                <span className={styles.rowPrice}>{r.total != null ? formatPrice(r.total) : "MRP"}</span>
              </div>
              <div className={styles.rowCtl}>
                <button onClick={() => remove(r.dish.slug)} aria-label={`One less ${r.dish.name}`}>
                  −
                </button>
                <span>{r.qty}</span>
                <button onClick={() => add(r.dish.slug)} aria-label={`One more ${r.dish.name}`}>
                  +
                </button>
                <button className={styles.x} onClick={() => clearLine(r.dish.slug)} aria-label={`Remove ${r.dish.name}`}>
                  ✕
                </button>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
        {rows.length === 0 && <li className={styles.none}>No dishes yet.</li>}
      </ul>

      <div className={styles.meter}>
        <div className={styles.meterTop}>
          <span>Is it enough?</span>
          <strong>{meter.label}</strong>
        </div>
        <div className={styles.bar}>
          <motion.span animate={{ width: `${meter.pct}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
        </div>
      </div>

      <div className={styles.totals}>
        <div>
          <span>Per person</span>
          <strong>{formatPrice(perHead)}</strong>
        </div>
        <div className={styles.grand}>
          <span>Total</span>
          <motion.strong key={total} initial={{ scale: 1.15 }} animate={{ scale: 1 }}>
            {formatPrice(total)}
          </motion.strong>
        </div>
        <small>{site.vatNote}</small>
      </div>

      <div className={styles.branch}>
        <span>Send to</span>
        <div className={styles.branchBtns} role="radiogroup" aria-label="Branch">
          {site.branches.map((x) => (
            <button
              key={x.id}
              role="radio"
              aria-checked={branch === x.id}
              className={branch === x.id ? styles.on : undefined}
              onClick={() => setBranch(x.id)}
            >
              {x.name}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.actions}>
        <a href={`tel:${b.phone}`} className={`btn btn-primary ${count ? "" : styles.disabled}`} aria-disabled={!count}>
          Call to order · {b.phoneDisplay}
        </a>
        <div className={styles.secondary}>
          <a href={count ? wa : undefined} target="_blank" rel="noopener noreferrer" className={`btn btn-dark ${count ? "" : styles.disabled}`} aria-disabled={!count}>
            WhatsApp
          </a>
          <button onClick={copy} className="btn btn-dark" disabled={!count}>
            {copied ? "Copied ✓" : "Copy list"}
          </button>
        </div>
        <a href={b.facebook} target="_blank" rel="noopener noreferrer" className={styles.fb}>
          Or message {b.name} on Facebook →
        </a>
        <div className={styles.save}>
          {loggedIn ? (
            <button onClick={save} disabled={!count || saving}>
              {saving ? "Saving…" : saved === "ok" ? "Saved to your profile ✓" : "♥ Save this table"}
            </button>
          ) : (
            <Link href="/login?next=/table">Sign in to save this table</Link>
          )}
          {saved && saved !== "ok" && <small role="alert">{saved}</small>}
        </div>
      </div>
    </aside>
  );
}
