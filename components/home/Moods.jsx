"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import BrandPattern from "@/components/BrandPattern";
import styles from "./Moods.module.css";

const moods = [
  {
    glyph: "午",
    title: "Lunch dim sum",
    when: "Sat – Thu · from 12 PM",
    text: "Baskets of hargao, sui mai and cheung fun to share around the table. Midday, the dim sum way.",
    tone: "#d8447d",
  },
  {
    glyph: "家",
    title: "Family table",
    when: "Every day",
    text: "Long tables, shared plates and everyone reaching across. Bring the whole family — we have room.",
    tone: "#eb3e74",
  },
  {
    glyph: "辣",
    title: "Spice night",
    when: "For the brave",
    text: "Naga prawn, YCD special fried rice, wontons in chili oil. Our heat is real — order a cold drink first.",
    tone: "#e0336f",
  },
  {
    glyph: "饮",
    title: "Drinks & bites",
    when: "Afternoons",
    text: "A Thai milk iced tea or a lychee cooler with something crispy on the side — rangoon, tempura, cabbage rolls.",
    tone: "#c64479",
  },
  {
    glyph: "夜",
    title: "Late bites",
    when: "Kitchen till 10:30 PM",
    text: "Dinner after work, a last plate of dumplings, sweet sesame crisps to finish. We keep the wok hot.",
    tone: "#9e2a5a",
  },
];

export default function Moods() {
  const [active, setActive] = useState(0);

  return (
    <section className={`section ${styles.moods}`}>
      <BrandPattern tone="pink" position="right" />
      <div className="container">
        <div className={styles.head}>
          <span className="eyebrow eyebrow-light">At Yum Cha</span>
          <h2 className={styles.title}>
            Every visit has a <span className="text-hi">mood.</span>
          </h2>
        </div>

        <ul className={styles.list}>
          {moods.map((m, i) => {
            const open = i === active;
            return (
              <motion.li
                key={m.title}
                layout
                transition={{ type: "spring", stiffness: 220, damping: 30 }}
                className={`${styles.card} ${open ? styles.open : ""}`}
                style={{ "--tone": m.tone }}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                tabIndex={0}
                aria-expanded={open}
              >
                <span className={styles.glyph} aria-hidden="true">
                  {m.glyph}
                </span>
                <span className={styles.index}>{String(i + 1).padStart(2, "0")}</span>
                <div className={styles.body}>
                  <span className={styles.when}>{m.when}</span>
                  <h3>{m.title}</h3>
                  <motion.p
                    initial={false}
                    animate={{ opacity: open ? 1 : 0, y: open ? 0 : 12 }}
                    transition={{ duration: 0.35, delay: open ? 0.15 : 0 }}
                  >
                    {m.text}
                  </motion.p>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
