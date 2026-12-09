"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { TABLE_KEY as KEY } from "./tableStorage";

/**
 * State for the "Set your own table" builder.
 * Kept in localStorage so the table survives a refresh.
 */
export function useTable(items) {
  const [lines, setLines] = useState({}); // { slug: qty }
  const [guests, setGuests] = useState(2);
  const [branch, setBranch] = useState("gulshan");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "null");
      if (saved) {
        // drop anything that's no longer on the menu
        const valid = Object.fromEntries(Object.entries(saved.lines || {}).filter(([s]) => items.some((i) => i.slug === s)));
        setLines(valid);
        if (saved.guests) setGuests(saved.guests);
        if (saved.branch) setBranch(saved.branch);
      }
    } catch {}
    setLoaded(true);
  }, [items]);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ lines, guests, branch }));
    } catch {}
  }, [lines, guests, branch, loaded]);

  const add = useCallback((slug) => setLines((l) => ({ ...l, [slug]: (l[slug] || 0) + 1 })), []);
  const remove = useCallback(
    (slug) =>
      setLines((l) => {
        const next = { ...l };
        if (next[slug] > 1) next[slug] -= 1;
        else delete next[slug];
        return next;
      }),
    []
  );
  const clearLine = useCallback((slug) => setLines(({ [slug]: _, ...rest }) => rest), []);
  const clear = useCallback(() => setLines({}), []);

  const summary = useMemo(() => {
    const rows = Object.entries(lines)
      .map(([slug, qty]) => {
        const dish = items.find((i) => i.slug === slug);
        return dish ? { dish, qty, total: dish.price != null ? dish.price * qty : null } : null;
      })
      .filter(Boolean);
    const total = rows.reduce((s, r) => s + (r.total || 0), 0);
    const count = rows.reduce((s, r) => s + r.qty, 0);
    // food dishes only, for the "is it enough?" meter
    const food = rows.filter((r) => r.dish.category !== "drinks").reduce((s, r) => s + r.qty, 0);
    return { rows, total, count, food, perHead: guests ? Math.round(total / guests) : total };
  }, [lines, items, guests]);

  return { lines, guests, setGuests, branch, setBranch, add, remove, clearLine, clear, loaded, ...summary };
}
