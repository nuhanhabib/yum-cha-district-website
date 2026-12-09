"use client";

import { useCallback, useRef, useState } from "react";
import DishArt from "@/components/DishArt";
import { menu } from "@/data/menu";
import styles from "./FireSteam.module.css";

const find = (s) => menu.find((m) => m.slug === s);
const fireDish = find("wok-charred-beef");
const steamDish = find("hargao");

const fireList = ["Wok Charred Beef", "Naga Prawn", "YCD Special Chili Crab", "Sichuan Cashew Chicken"];
const steamList = ["Hargao", "Chicken Cheung Fun", "Nori-Wrapped Prawn Sui Mai", "Hainanese Chicken Dumpling"];

export default function FireSteam() {
  const [pos, setPos] = useState(50);
  const box = useRef(null);
  const dragging = useRef(false);

  const update = useCallback((clientX) => {
    const r = box.current.getBoundingClientRect();
    const p = ((clientX - r.left) / r.width) * 100;
    setPos(Math.min(92, Math.max(8, p)));
  }, []);

  const onDown = (e) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    update(e.clientX);
  };
  const onMove = (e) => dragging.current && update(e.clientX);
  const onUp = () => (dragging.current = false);
  const onKey = (e) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(8, p - 5));
    if (e.key === "ArrowRight") setPos((p) => Math.min(92, p + 5));
  };

  return (
    <section className={styles.section}>
      <div className={styles.marquee} aria-hidden="true">
        <span>Wok hei · Dim sum · Since the first flame · Wok hei · Dim sum · Since the first flame ·</span>
      </div>

      <div className="container">
        <div className={styles.head}>
          <span className="eyebrow">Our kitchen</span>
          <h2 className={styles.title}>
            Two stations. <span className="text-maroon">One table.</span>
          </h2>
          <p>Drag to see both sides of the kitchen.</p>
        </div>

        <div
          ref={box}
          className={styles.compare}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          style={{ "--pos": `${pos}%` }}
        >
          {/* FIRE (bottom layer, full width) */}
          <div className={`${styles.side} ${styles.fire}`}>
            <div className={styles.flames} aria-hidden="true" />
            <div className={styles.art}>
              <DishArt dish={fireDish} size={360} />
            </div>
            <div className={styles.label}>
              <h3>Fire</h3>
              <p>Blazing woks, smoky char, serious heat.</p>
              <ul>
                {fireList.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* STEAM (top layer, clipped by the handle) */}
          <div className={`${styles.side} ${styles.steam}`} aria-hidden={pos < 15}>
            <div className={styles.wisps} aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className={styles.art}>
              <DishArt dish={steamDish} size={360} />
            </div>
            <div className={styles.label}>
              <h3>Steam</h3>
              <p>Bamboo baskets, delicate folds, gentle heat.</p>
              <ul>
                {steamList.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </div>

          <div
            className={styles.handle}
            role="slider"
            tabIndex={0}
            aria-label="Compare fire and steam"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            onKeyDown={onKey}
          >
            <span>⟷</span>
          </div>
        </div>
      </div>
    </section>
  );
}
