import Link from "next/link";
import site from "@/lib/site";
import styles from "./page.module.css";

// Temporary home — the full animated hero, signatures and sections arrive in Part 2.
export default function Home() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <span className="eyebrow">{site.intro}</span>
        <h1 className={styles.title}>
          The Pan-Asian
          <br />
          <span className="text-yellow">Love Affair</span>
        </h1>
        <p className={styles.lead}>{site.description}</p>
        <div className={styles.actions}>
          <Link href="/menu" className="btn btn-primary">
            Open the menu
          </Link>
          <Link href="/#locations" className="btn btn-ghost" style={{ color: "var(--cream-100)" }}>
            <span>Find us</span>
          </Link>
        </div>
      </div>
      <div className={styles.outline} aria-hidden="true">
        Dim sum · Fire · Steam · Tea · Dim sum · Fire · Steam · Tea ·
      </div>
    </section>
  );
}
