"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import DishArt from "@/components/DishArt";
import { menu, formatPrice } from "@/data/menu";
import styles from "./Signatures.module.css";

const PICKS = [
  "wonton-in-chili-oil",
  "nori-wrapped-prawn-sui-mai",
  "prawn-and-cream-cheese-rangoon",
  "chicken-nanban",
  "hot-seafood-noodles",
  "wok-charred-beef",
  "stir-fried-calamari",
  "thai-milk-iced-tea",
];
const picks = PICKS.map((s) => menu.find((m) => m.slug === s)).filter(Boolean);

// Pinned section: scrolling down slides the cards sideways (desktop).
// On small screens it's a normal swipeable row.
export default function Signatures() {
  const wrap = useRef(null);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-62%"]);
  const big = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  return (
    <section ref={wrap} className={styles.wrap} aria-labelledby="sig-title">
      <div className={styles.sticky}>
        <motion.div className={styles.bigText} style={{ x: big }} aria-hidden="true">
          Dangerously delicious · Dangerously delicious ·
        </motion.div>

        <div className={`container ${styles.head}`}>
          <div>
            <span className="eyebrow">Crowd favourites</span>
            <h2 id="sig-title" className={styles.title}>
              Dangerously
              <br />
              delicious.
            </h2>
          </div>
          <Link href="/menu" className="btn btn-dark">
            Full menu →
          </Link>
        </div>

        <motion.ul className={styles.track} style={{ x }}>
          {picks.map((d, i) => (
            <li key={d.slug} className={styles.card} style={{ "--tilt": `${i % 2 ? 3 : -3}deg` }}>
              <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
              <div className={styles.art}>
                <DishArt dish={d} size={220} />
              </div>
              <div className={styles.info}>
                <h3>{d.name}</h3>
                <p>{d.description}</p>
                <div className={styles.row}>
                  <strong>{formatPrice(d.price)}</strong>
                  {d.spice === "hot" && <span className="chip chip-hot">Hot</span>}
                  {d.pieces && <span className="chip">{d.pieces} pcs</span>}
                </div>
              </div>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
