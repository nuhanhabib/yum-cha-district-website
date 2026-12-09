"use client";

import Link from "next/link";
import DishArt from "@/components/DishArt";
import OpenStatus from "@/components/home/OpenStatus";
import { formatPrice } from "@/data/menu";
import styles from "./Profile.module.css";

export default function Overview({ user, items, branch, go }) {
  const latest = user.savedTables.at(-1);
  const favs = user.favorites.map((s) => items.find((i) => i.slug === s)).filter(Boolean).slice(0, 4);

  return (
    <div className={styles.overview}>
      <Link href="/table" className={`${styles.card} ${styles.cta}`}>
        <span className={styles.cardKicker}>Plan a visit</span>
        <h3>Set a new table</h3>
        <p>Pick dishes, add your guests and see the total before you call.</p>
        <span className={styles.arrow}>→</span>
      </Link>

      <div className={`${styles.card} ${styles.branchCard}`}>
        <span className={styles.cardKicker}>Your usual branch</span>
        <h3>{branch.name}</h3>
        <OpenStatus />
        <p className={styles.addr}>{branch.address}</p>
        <div className={styles.row}>
          <a href={`tel:${branch.phone}`} className="btn btn-primary">
            Call
          </a>
          <a href={branch.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
            Directions ↗
          </a>
        </div>
      </div>

      <div className={styles.card}>
        <span className={styles.cardKicker}>Last saved table</span>
        {latest ? (
          <>
            <h3>{latest.name}</h3>
            <p>
              {latest.lines.reduce((s, l) => s + l.qty, 0)} dishes · {latest.guests} guests · {formatPrice(latest.total)}
            </p>
            <button className={styles.textBtn} onClick={() => go("tables")}>
              See all saved tables →
            </button>
          </>
        ) : (
          <>
            <h3>Nothing saved yet</h3>
            <p>Build a table and hit “Save this table” to keep it here.</p>
          </>
        )}
      </div>

      <div className={styles.card}>
        <span className={styles.cardKicker}>Favourites</span>
        {favs.length ? (
          <>
            <ul className={styles.favMini}>
              {favs.map((d) => (
                <li key={d.slug} title={d.name}>
                  <DishArt dish={d} size={64} />
                </li>
              ))}
            </ul>
            <button className={styles.textBtn} onClick={() => go("favourites")}>
              See all {user.favorites.length} →
            </button>
          </>
        ) : (
          <>
            <h3>No favourites yet</h3>
            <p>
              Tap the ♥ on any dish in the <Link href="/menu">menu</Link>.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
