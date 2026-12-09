"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import DishArt from "@/components/DishArt";
import { formatPrice } from "@/data/menu";
import styles from "./FlipBook.module.css";

const PER_PAGE = 9;
const TURN = 0.9; // seconds

function useIsNarrow(bp = 820) {
  const [narrow, setNarrow] = useState(null); // null until we know the screen size
  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${bp}px)`);
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [bp]);
  return narrow;
}

/* Turn categories into a flat list of pages:
   [intro page, items page, items page, ...] for each category */
function buildPages(categories, items, step) {
  const pages = [];
  categories.forEach((cat, ci) => {
    const list = items.filter((i) => i.category === cat.id);
    if (!list.length) return;
    // in spread view, every chapter opens on a left-hand page
    if (step === 2 && pages.length % 2 === 1) pages.push(null);
    const pick = list.find((i) => i.featured) || list[0];
    pages.push({ type: "intro", cat, chapter: ci + 1, pick, count: list.length });
    for (let i = 0; i < list.length; i += PER_PAGE) {
      pages.push({ type: "items", cat, items: list.slice(i, i + PER_PAGE), cont: i > 0 });
    }
  });
  return pages;
}

function IntroPage({ page }) {
  return (
    <div className={styles.intro}>
      <span className={styles.chapter}>Chapter {String(page.chapter).padStart(2, "0")}</span>
      <span className={styles.stamp} aria-hidden="true">
        {page.cat.zh}
      </span>
      <h3 className={styles.catName}>{page.cat.name}</h3>
      <p className={styles.blurb}>{page.cat.blurb}</p>
      <div className={styles.pickArt}>
        <DishArt dish={page.pick} size={200} />
      </div>
      <p className={styles.pick}>
        <span>Chef&apos;s pick</span>
        {page.pick.name}
      </p>
      <span className={styles.count}>{page.count} dishes</span>
    </div>
  );
}

function ItemsPage({ page }) {
  return (
    <div className={styles.items}>
      <h4 className={styles.itemsHead}>
        {page.cat.name}
        {page.cont && <small> (cont.)</small>}
      </h4>
      <ul>
        {page.items.map((d) => (
          <li key={d.slug}>
            <div className={styles.lineTop}>
              <span className={styles.dishName}>
                {d.name}
                {d.featured && <b title="Signature"> ★</b>}
                {d.spice === "hot" && <b title="Hot"> 🌶</b>}
                {d.veg && <b title="Vegetarian" className={styles.veg}> ●</b>}
              </span>
              <span className={styles.leader} />
              <span className={styles.price}>{formatPrice(d.price)}</span>
            </div>
            {(d.description || d.pieces) && (
              <p className={styles.dishDesc}>
                {d.pieces && <em>{d.pieces} pcs · </em>}
                {d.description}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function BlankPage() {
  return (
    <div className={styles.blank}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/symbol.svg" alt="" aria-hidden="true" />
      <p>Made for sharing.</p>
      <small>All prices in BDT, inclusive of 5% VAT.</small>
    </div>
  );
}

function Page({ page, side, number }) {
  return (
    <div className={`${styles.page} ${styles[side]}`}>
      {!page ? <BlankPage /> : page.type === "intro" ? <IntroPage page={page} /> : <ItemsPage page={page} />}
      {number != null && <span className={styles.pageNo}>{number}</span>}
    </div>
  );
}

export default function FlipBook({ categories, items }) {
  const narrow = useIsNarrow();
  // Desktop shows spreads (2 pages), mobile shows 1 page at a time
  const step = narrow ? 1 : 2;
  const pages = useMemo(() => buildPages(categories, items, step), [categories, items, step]);
  const ready = narrow !== null;
  const total = Math.ceil(pages.length / step);
  const [spread, setSpread] = useState(0);
  const [turn, setTurn] = useState(null); // { dir: 1 | -1, to }

  useEffect(() => setSpread(0), [narrow]);

  const goTo = useCallback(
    (to) => {
      if (turn || to === spread || to < 0 || to >= total) return;
      setTurn({ dir: to > spread ? 1 : -1, to });
    },
    [turn, spread, total]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.("input, textarea")) return;
      if (e.key === "ArrowRight") goTo(spread + 1);
      if (e.key === "ArrowLeft") goTo(spread - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goTo, spread]);

  const pageAt = (s, side) => pages[s * step + (side === "right" ? 1 : 0)];
  const finish = () => {
    setSpread(turn.to);
    setTurn(null);
  };

  // first spread index for each category (for the tabs)
  const catSpread = useMemo(() => {
    const map = {};
    pages.forEach((p, i) => {
      if (p?.type === "intro" && map[p.cat.id] == null) map[p.cat.id] = Math.floor(i / step);
    });
    return map;
  }, [pages, step]);
  const s = turn ? turn.to : spread;
  const currentCat = (pageAt(s, "left") || pageAt(s, "right"))?.cat.id;

  // Avoid a flash of the wrong layout before the screen size is known
  if (!ready) return <div className={styles.wrap}><div className={styles.placeholder} /></div>;

  /* ---------- Mobile: single page with a flip ---------- */
  if (narrow) {
    const shown = turn ? turn.to : spread;
    return (
      <div className={styles.wrap}>
        <div className={`${styles.book} ${styles.single}`}>
          <AnimatePresence mode="wait" initial={false} custom={turn?.dir || 1} onExitComplete={() => turn && finish()}>
            <motion.div
              key={shown}
              className={styles.singleInner}
              custom={turn?.dir || 1}
              variants={{
                enter: (d) => ({ rotateY: d * 90, opacity: 0.4 }),
                center: { rotateY: 0, opacity: 1 },
                exit: (d) => ({ rotateY: d * -90, opacity: 0.4 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: TURN / 2, ease: "easeInOut" }}
              style={{ transformOrigin: turn?.dir === -1 ? "right center" : "left center" }}
            >
              <Page page={pages[shown]} side="right" number={shown + 1} />
            </motion.div>
          </AnimatePresence>
        </div>
        <Controls {...{ spread: turn ? turn.to : spread, total, goTo, categories, catSpread, currentCat }} />
      </div>
    );
  }

  /* ---------- Desktop: two-page spread with a 3D page turn ---------- */
  const leftPage = turn?.dir === -1 ? pageAt(turn.to, "left") : pageAt(spread, "left");
  const rightPage = turn?.dir === 1 ? pageAt(turn.to, "right") : pageAt(spread, "right");
  const num = (s, side) => s * 2 + (side === "right" ? 2 : 1);

  return (
    <div className={styles.wrap}>
      <div className={styles.book}>
        <Page page={leftPage} side="left" number={num(turn?.dir === -1 ? turn.to : spread, "left")} />
        <Page page={rightPage} side="right" number={num(turn?.dir === 1 ? turn.to : spread, "right")} />
        <div className={styles.spine} aria-hidden="true" />

        {turn && (
          <motion.div
            className={`${styles.leaf} ${turn.dir === 1 ? styles.leafRight : styles.leafLeft}`}
            initial={{ rotateY: 0 }}
            animate={{ rotateY: turn.dir === 1 ? -180 : 180 }}
            transition={{ duration: TURN, ease: [0.645, 0.045, 0.355, 1] }}
            onAnimationComplete={finish}
          >
            <div className={styles.face}>
              <Page
                page={turn.dir === 1 ? pageAt(spread, "right") : pageAt(spread, "left")}
                side={turn.dir === 1 ? "right" : "left"}
              />
              <motion.span
                className={styles.shade}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.5, 0] }}
                transition={{ duration: TURN }}
              />
            </div>
            <div className={`${styles.face} ${styles.back}`}>
              <Page
                page={turn.dir === 1 ? pageAt(turn.to, "left") : pageAt(turn.to, "right")}
                side={turn.dir === 1 ? "left" : "right"}
              />
            </div>
          </motion.div>
        )}

        {/* click zones on the page edges */}
        <button className={`${styles.edge} ${styles.edgeL}`} onClick={() => goTo(spread - 1)} aria-label="Previous page" disabled={spread === 0} />
        <button className={`${styles.edge} ${styles.edgeR}`} onClick={() => goTo(spread + 1)} aria-label="Next page" disabled={spread === total - 1} />
      </div>
      <Controls {...{ spread: turn ? turn.to : spread, total, goTo, categories, catSpread, currentCat }} />
    </div>
  );
}

function Controls({ spread, total, goTo, categories, catSpread, currentCat }) {
  return (
    <div className={styles.controls}>
      <div className={styles.nav}>
        <button onClick={() => goTo(spread - 1)} disabled={spread === 0} aria-label="Previous page">
          ←
        </button>
        <span>
          {String(spread + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <button onClick={() => goTo(spread + 1)} disabled={spread === total - 1} aria-label="Next page">
          →
        </button>
      </div>
      <div className={styles.tabs} role="tablist" aria-label="Menu chapters">
        {categories
          .filter((c) => catSpread[c.id] != null)
          .map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={currentCat === c.id}
              className={currentCat === c.id ? styles.tabOn : undefined}
              onClick={() => goTo(catSpread[c.id])}
            >
              {c.name}
            </button>
          ))}
      </div>
    </div>
  );
}
