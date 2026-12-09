"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import Reveal from "@/components/Reveal";
import { menu, categories } from "@/data/menu";
import site from "@/lib/site";
import BrandPattern from "@/components/BrandPattern";
import styles from "./About.module.css";

const statement = "Bold Pan-Asian flavours, made for sharing.";

function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setVal(Math.round(v)) });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

export default function About() {
  const years = new Date().getFullYear() - site.since;
  const stats = [
    { value: years, suffix: "+", label: "Years of dim sum" },
    { value: site.branches.length, label: "Branches in Dhaka" },
    { value: menu.length, label: "Dishes on the menu" },
    { value: categories.length, label: "Menu sections" },
  ];

  return (
    <section id="about" className={`section ${styles.about}`}>
      <BrandPattern tone="light" position="right" />
      <div className={`container ${styles.grid}`}>
        <div>
          <span className="eyebrow">About us</span>
          <h2 className={styles.statement}>
            {statement.split(" ").map((w, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0.12 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-20% 0px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className={w.toLowerCase().includes("pan-asian") ? styles.hl : undefined}
              >
                {w}{" "}
              </motion.span>
            ))}
          </h2>

          <div className={styles.badge} aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs>
                <path id="about-badge" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
              </defs>
              <text>
                <textPath href="#about-badge">Est. 2017 · Dhaka · 饮茶区 · Est. 2017 · Dhaka ·</textPath>
              </text>
            </svg>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/symbol-white.svg" alt="" />
          </div>
        </div>

        <div className={styles.story}>
          <Reveal>
            <p className={styles.lead}>
              Since {site.since}, we&apos;ve been bringing the big, bold flavours of Asia to Dhaka — with our own
              twist.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p>
              Chinese, Japanese, Korean and Thai influences meet on one menu: dim sum from traditional hargao to
              house-made dumplings you won&apos;t find anywhere else, wok-charred beef, Korean bulgogi, Japanese nanban,
              fiery Naga prawns and a few secret recipes we&apos;ll never tell.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p>
              Bring your people, fill the table and order too much. That&apos;s the Yum Cha way.
            </p>
          </Reveal>

          <dl className={styles.stats}>
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={0.1 * i} className={styles.stat}>
                <dt>{s.label}</dt>
                <dd>
                  <Counter to={s.value} suffix={s.suffix} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
