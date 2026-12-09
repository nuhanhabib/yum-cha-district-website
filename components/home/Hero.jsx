"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import DishArt from "@/components/DishArt";
import { menu, formatPrice } from "@/data/menu";
import site from "@/lib/site";
import BrandPattern from "@/components/BrandPattern";
import styles from "./Hero.module.css";

const HERO_SLUGS = [
  "hargao",
  "wonton-in-chili-oil",
  "ycd-special-fried-rice",
  "naga-prawn",
  "beef-bulgogi",
  "ycd-special-chili-crab",
];
const dishes = HERO_SLUGS.map((s) => menu.find((m) => m.slug === s)).filter(Boolean);
const INTERVAL = 5200;

// "YCD Special Chili Crab" -> ["YCD Special", "Chili Crab"]
function splitName(name) {
  const words = name.split(" ");
  if (words.length <= 2) return [name];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const dish = dishes[index];

  const go = useCallback((next) => {
    setIndex((i) => {
      const n = (next + dishes.length) % dishes.length;
      setDir(n > i || (i === dishes.length - 1 && n === 0) ? 1 : -1);
      return n;
    });
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(index + 1), INTERVAL);
    return () => clearTimeout(t);
  }, [index, paused, go]);

  return (
    <section
      id="signatures"
      className={styles.hero}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Signature dishes"
    >
      <BrandPattern tone="pink" position="left" />
      <div className={styles.glow} />
      <span className={styles.vertical} aria-hidden="true">
        {site.localNames.zh} · Since {site.since}
      </span>

      <div className={`container ${styles.grid}`}>
        {/* ---------- Copy ---------- */}
        <div className={styles.copy}>
          <span className={styles.kicker}>
            <span className={styles.dot} /> House signature · {String(index + 1).padStart(2, "0")} /{" "}
            {String(dishes.length).padStart(2, "0")}
          </span>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={dish.slug} className={styles.dishText}>
              <h2 className={styles.title} aria-live="polite">
                {splitName(dish.name).map((line, li) => (
                  <span className={styles.line} key={line}>
                    <motion.span
                      initial={{ y: "105%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "-105%" }}
                      transition={{ duration: 0.55, delay: li * 0.07, ease: [0.76, 0, 0.24, 1] }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h2>

              <motion.p
                className={styles.desc}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, delay: 0.2 }}
              >
                {dish.description}
              </motion.p>

              <motion.div
                className={styles.meta}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
              >
                <span className={styles.price}>{formatPrice(dish.price)}</span>
                {dish.pieces && <span className="chip">{dish.pieces} pcs</span>}
                {dish.spice === "hot" && <span className="chip chip-hot">🌶 Hot</span>}
                {dish.spice === "mild" && <span className="chip chip-mild">Mild</span>}
              </motion.div>
            </motion.div>
          </AnimatePresence>

          <div className={styles.actions}>
            <Link href="/menu" className="btn btn-primary">
              See the full menu
            </Link>
            <Link href="/#locations" className={`btn btn-ghost ${styles.ghost}`}>
              <span>Visit us</span>
            </Link>
          </div>

          <div className={styles.controls}>
            <button onClick={() => go(index - 1)} aria-label="Previous dish" className={styles.arrow}>
              ←
            </button>
            <div className={styles.dots}>
              {dishes.map((d, i) => (
                <button
                  key={d.slug}
                  onClick={() => go(i)}
                  aria-label={`Show ${d.name}`}
                  aria-current={i === index}
                  className={`${styles.dotBtn} ${i === index ? styles.dotActive : ""}`}
                >
                  {i === index && (
                    <motion.span
                      key={`${index}-${paused}`}
                      className={styles.dotFill}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused ? 0 : 1 }}
                      transition={{ duration: paused ? 0 : INTERVAL / 1000, ease: "linear" }}
                    />
                  )}
                </button>
              ))}
            </div>
            <button onClick={() => go(index + 1)} aria-label="Next dish" className={styles.arrow}>
              →
            </button>
          </div>
        </div>

        {/* ---------- Plate ---------- */}
        <div className={styles.stage}>
          <div className={styles.plate}>
            <svg className={styles.ring} viewBox="0 0 200 200" aria-hidden="true">
              <defs>
                <path id="hero-ring" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
              </defs>
              <text>
                <textPath href="#hero-ring">
                  Dim sum · Fire · Steam · Tea · Since 2017 · Dim sum · Fire · Steam · Tea · Since 2017 ·
                </textPath>
              </text>
            </svg>

            <AnimatePresence mode="popLayout" initial={false} custom={dir}>
              <motion.div
                key={dish.slug}
                className={styles.dish}
                custom={dir}
                variants={{
                  enter: (d) => ({ rotate: d * 120, x: d * 260, opacity: 0, scale: 0.7 }),
                  center: { rotate: 0, x: 0, opacity: 1, scale: 1 },
                  exit: (d) => ({ rotate: d * -120, x: d * -260, opacity: 0, scale: 0.7 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
              >
                <div className={dish.image ? undefined : styles.spin}>
                  <DishArt dish={dish} size={420} priority />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Mini dishes orbiting the plate edge */}
          <ul className={styles.orbit}>
            {dishes.map((d, i) => {
              const offset = (i - index + dishes.length) % dishes.length;
              if (offset === 0) return null;
              const angle = -70 + offset * 32; // fan along the left edge
              return (
                <motion.li
                  key={d.slug}
                  className={styles.mini}
                  animate={{ rotate: angle }}
                  transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
                >
                  <motion.button
                    onClick={() => go(i)}
                    aria-label={`Show ${d.name}`}
                    animate={{ rotate: -angle }}
                    transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
                    whileHover={{ scale: 1.12 }}
                  >
                    <DishArt dish={d} size={84} />
                  </motion.button>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
