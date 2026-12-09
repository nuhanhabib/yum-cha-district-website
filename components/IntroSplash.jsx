"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import BrandPattern from "./BrandPattern";
import site from "@/lib/site";
import styles from "./IntroSplash.module.css";

const STORAGE_KEY = "yc-intro-seen";
const DURATION = 2800; // ms before the screen opens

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
    const t = setTimeout(close, DURATION);
    return () => clearTimeout(t);
  }, []);

  function close() {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    document.body.style.overflow = "";
    setVisible(false);
  }

  const ease = [0.76, 0, 0.24, 1];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div className={styles.splash} role="presentation" exit={{ pointerEvents: "none" }}>
          {/* two halves that slide apart on exit */}
          <motion.div className={`${styles.half} ${styles.top}`} exit={{ y: "-100%" }} transition={{ duration: 0.9, ease }}>
            <BrandPattern tone="pink" position="center" />
          </motion.div>
          <motion.div className={`${styles.half} ${styles.bottom}`} exit={{ y: "100%" }} transition={{ duration: 0.9, ease }}>
            <BrandPattern tone="pink" position="center" />
          </motion.div>

          <motion.div className={styles.content} exit={{ opacity: 0, scale: 1.1, filter: "blur(6px)" }} transition={{ duration: 0.45 }}>
            <motion.span
              className={styles.ring}
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: [0.4, 1.25], opacity: [0, 0.6, 0] }}
              transition={{ delay: 0.5, duration: 1.4, ease: "easeOut" }}
            />
            <motion.img
              src="/brand/symbol-white.svg"
              alt=""
              className={styles.symbol}
              initial={{ scale: 0, rotate: -200, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 70, damping: 13, delay: 0.1 }}
            />
            <div className={styles.textMask}>
              <motion.img
                src="/brand/text-white.svg"
                alt={site.fullName}
                className={styles.text}
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ delay: 0.75, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <motion.p
              className={styles.est}
              initial={{ opacity: 0, letterSpacing: "0.9em" }}
              animate={{ opacity: 1, letterSpacing: "0.5em" }}
              transition={{ delay: 1.3, duration: 0.9 }}
            >
              Est. {site.since}
            </motion.p>
            <div className={styles.loader} aria-hidden="true">
              <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.3, duration: (DURATION - 400) / 1000, ease: "easeInOut" }} />
            </div>
          </motion.div>

          <button className={styles.skip} onClick={close}>
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
