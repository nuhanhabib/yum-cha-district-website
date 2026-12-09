import Link from "next/link";
import site from "@/lib/site";
import Ticker from "./Ticker";
import Logo from "./Logo";
import BrandPattern from "./BrandPattern";
import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Ticker variant="light" reverse speed={40} />
      <BrandPattern tone="pink" position="right" spin />

      <div className={`container ${styles.top}`}>
        <h2 className={styles.headline}>
          Let&apos;s raise a cup of <span className="text-hi">tea</span> together.
        </h2>
        <Link href="/book" className="btn btn-primary">
          Book a table
        </Link>
      </div>

      <div className={`container ${styles.grid}`}>
        <div>
          <Logo variant="white" height={130} className={styles.logo} />
          <h3 className={styles.colTitle}>Explore</h3>
          <ul className={styles.list}>
            {site.nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {site.branches.map((b) => (
          <div key={b.id}>
            <h3 className={styles.colTitle}>{b.name}</h3>
            <address className={styles.address}>{b.address}</address>
            <ul className={styles.list}>
              <li>
                <a href={`tel:${b.phone}`}>{b.phoneDisplay}</a>
              </li>
              <li>
                <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer">
                  Get directions ↗
                </a>
              </li>
              <li>
                <a href={b.facebook} target="_blank" rel="noopener noreferrer">
                  Facebook ↗
                </a>
              </li>
            </ul>
          </div>
        ))}

        <div>
          <h3 className={styles.colTitle}>Hours</h3>
          <ul className={styles.hours}>
            {site.hours.map((h) => (
              <li key={h.days}>
                <span>{h.days}</span>
                <span>
                  {h.open} – {h.close}
                </span>
              </li>
            ))}
            <li className={styles.note}>Kitchen closes at {site.kitchenCloses}</li>
          </ul>
          <a className={styles.email} href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>
      </div>


      <div className={`container ${styles.bottom}`}>
        <span>
          © {site.since}–{year} {site.fullName}™. All rights reserved.
        </span>
        <span className="bn">{site.localNames.bn}</span>
      </div>
    </footer>
  );
}
