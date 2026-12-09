"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Logo from "@/components/Logo";
import { menu } from "@/data/menu";
import site from "@/lib/site";
import styles from "./Welcome.module.css";

// Photos for the moving background columns
const SLUGS = [
  "hargao", "wonton-in-chili-oil", "chicken-and-prawn-sui-mai", "naga-prawn",
  "nori-wrapped-prawn-sui-mai", "chicken-cheung-fun", "ycd-special-fried-rice", "beef-bulgogi",
  "prawn-and-cream-cheese-rangoon", "hot-seafood-noodles", "chicken-lemongrass-sui-mai", "ycd-special-chili-crab",
  "beef-and-basil-potsticker", "stir-fried-calamari", "thai-milk-iced-tea", "chicken-nanban",
  "vegetable-dumplings", "seafood-bbq", "wok-charred-beef", "beef-and-mushroom-dumpling",
];
const photos = SLUGS.map((s) => menu.find((m) => m.slug === s)).filter((d) => d?.image);
const COLS = 5;
const columns = Array.from({ length: COLS }, (_, c) => photos.filter((_, i) => i % COLS === c));

export default function Welcome() {
  return (
    <section className={styles.welcome} aria-label={`Welcome to ${site.fullName}`}>
      {/* moving photo wall */}
      <div className={styles.wall} aria-hidden="true">
        {columns.map((col, c) => (
          <div key={c} className={`${styles.col} ${c % 2 ? styles.down : styles.up}`} style={{ "--dur": `${38 + c * 6}s` }}>
            {[0, 1].map((loop) => (
              <div key={loop} className={styles.stack}>
                {col.map((d, i) => (
                  <div key={`${loop}-${d.slug}`} className={styles.tile}>
                    <Image src={d.image} alt="" fill sizes="(max-width: 700px) 50vw, 22vw" priority={loop === 0 && i < 2} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className={styles.shade} />

      {/* the sign */}
      <div className={styles.center}>
        <motion.div
          className={styles.card}
          initial={{ opacity: 0, y: 40, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          <motion.span className={styles.frame} initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.7, duration: 0.8 }} />
          <motion.span className={styles.frame2} initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.85, duration: 0.8 }} />
          <p className={styles.est}>
            Est. <i>|</i> {site.since}
          </p>
          <motion.div initial={{ opacity: 0, scale: 0.8, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.5, type: "spring", stiffness: 90, damping: 14 }}>
            <Logo variant="pinkwhite" height={250} priority className={styles.logo} />
          </motion.div>
        </motion.div>

        <motion.p className={styles.tagline} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.7 }}>
          {site.intro} · {site.tagline}
        </motion.p>

        <motion.div className={styles.actions} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.7 }}>
          <Link href="/menu" className="btn btn-light">
            See the menu
          </Link>
          <Link href="/book" className="btn btn-dark">
            Book a table
          </Link>
        </motion.div>
      </div>

      <a href="#signatures" className={styles.scroll} aria-label="Scroll down">
        <span />
      </a>
    </section>
  );
}
