import Reveal from "@/components/Reveal";
import { news, formatNewsDate } from "@/data/news";
import BrandPattern from "@/components/BrandPattern";
import styles from "./Press.module.css";

/** "In the press" strip. Used on the home page (#news) and the brands page. */
export default function Press({ items = news, title = "In the press", dark = false, id = "news" }) {
  if (!items.length) return null;

  return (
    <section id={id} className={`section ${styles.press} ${dark ? styles.dark : ""}`}>
      <BrandPattern tone={dark ? "pink" : "light"} position="left" />
      <div className="container">
        <div className={styles.head}>
          <span className={`eyebrow ${dark ? "eyebrow-light" : ""}`}>News</span>
          <h2 className={styles.title}>{title}</h2>
        </div>

        <ul className={styles.grid}>
          {items.map((n, i) => (
            <Reveal as="li" key={n.id} delay={i * 0.08} className={styles.card}>
              <a href={n.url} target="_blank" rel="noopener noreferrer" className={styles.link}>
                <div className={styles.top}>
                  <span className={styles.outlet}>{n.outlet}</span>
                  {n.date && <time dateTime={n.date}>{formatNewsDate(n.date)}</time>}
                </div>
                <h3>{n.title}</h3>
                <p>{n.summary}</p>
                <span className={styles.more}>
                  Read the article <i aria-hidden="true">↗</i>
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
