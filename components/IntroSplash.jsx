"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import site from "@/lib/site";
import styles from "./IntroSplash.module.css";

const STORAGE_KEY = "yc-intro-seen";
const DURATION = 2600; // ms before the lid lifts

// Deterministic ember positions (same on server and client — no hydration mismatch)
const EMBERS = Array.from({ length: 22 }, (_, i) => ({
  left: 30 + ((i * 37) % 40), // 30%–70%
  delay: (i % 7) * 0.22,
  dur: 1.8 + (i % 5) * 0.35,
  size: 3 + (i % 4),
  drift: ((i % 2 ? 1 : -1) * (10 + (i * 13) % 30)),
}));

const letters = site.name.toUpperCase().split("");

export default function IntroSplash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {}
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (seen || reduced) {
      setVisible(false);
      return;
    }
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => close(), DURATION);
    return () => clearTimeout(t);
  }, []);

  function close() {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    document.body.style.overflow = "";
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div className={styles.splash} role="presentation" exit={{ pointerEvents: "none" }}>
          {/* Two halves of a steamer lid — they split on exit */}
          <motion.div
            className={`${styles.half} ${styles.top}`}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className={`${styles.half} ${styles.bottom}`}
            exit={{ y: "100%" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          />

          <motion.div
            className={styles.content}
            exit={{ opacity: 0, scale: 1.08, filter: "blur(6px)" }}
            transition={{ duration: 0.45 }}
          >
            <div className={styles.glow} />

            <div className={styles.embers} aria-hidden="true">
              {EMBERS.map((e, i) => (
                <span
                  key={i}
                  style={{
                    left: `${e.left}%`,
                    width: e.size,
                    height: e.size,
                    animationDelay: `${e.delay}s`,
                    animationDuration: `${e.dur}s`,
                    "--drift": `${e.drift}px`,
                  }}
                />
              ))}
            </div>

            <motion.svg
              className={styles.flame}
              viewBox="0 0 64 80"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="fl" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0" stopColor="#ff6a1a" />
                  <stop offset="0.6" stopColor="#ffc72c" />
                  <stop offset="1" stopColor="#fff2b8" />
                </linearGradient>
              </defs>
              <path
                className={styles.flameOuter}
                d="M32 4c4 14 18 22 18 42a18 18 0 0 1-36 0c0-10 6-16 9-22 1 6 4 9 7 10-2-12 0-22 2-30Z"
                fill="url(#fl)"
              />
              <path
                className={styles.flameInner}
                d="M32 34c2 7 9 11 9 20a9 9 0 0 1-18 0c0-5 3-8 5-11 1 3 2 4 4 5-1-6 0-10 0-14Z"
                fill="#fff6d1"
              />
            </motion.svg>

            <h1 className={styles.word} aria-label={site.name}>
              {letters.map((ch, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "110%", rotate: 8 }}
                  animate={{ y: "0%", rotate: 0 }}
                  transition={{ delay: 0.35 + i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  aria-hidden="true"
                >
                  {ch === " " ? " " : ch}
                </motion.span>
              ))}
            </h1>

            <motion.p
              className={styles.sub}
              initial={{ opacity: 0, letterSpacing: "0.6em" }}
              animate={{ opacity: 1, letterSpacing: "0.32em" }}
              transition={{ delay: 0.9, duration: 0.9 }}
            >
              District · {site.localNames.zh} · Since {site.since}
            </motion.p>

            <div className={styles.loader} aria-hidden="true">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.3, duration: (DURATION - 400) / 1000, ease: "easeInOut" }}
              />
            </div>

            <p className={styles.footnote}>Lighting up the wok…</p>
          </motion.div>

          <button className={styles.skip} onClick={close}>
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
