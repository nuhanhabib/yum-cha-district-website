import styles from "./Wordmark.module.css";

/**
 * Text wordmark used until the official logo file is dropped into /public/brand/logo.svg.
 * size: "sm" (navbar) | "lg" (splash / footer)
 */
export default function Wordmark({ size = "sm", light = false }) {
  return (
    <span className={`${styles.mark} ${styles[size]} ${light ? styles.light : ""}`}>
      <span className={styles.badge} aria-hidden="true">
        <svg viewBox="0 0 40 40">
          <circle cx="20" cy="20" r="19" fill="currentColor" />
          {/* steam wisps over a bowl */}
          <path d="M10 22h20a10 10 0 0 1-20 0Z" fill="var(--wm-bg)" />
          <path
            d="M16 17c-2-2 2-3 0-6M20 17c-2-2 2-3 0-6M24 17c-2-2 2-3 0-6"
            stroke="var(--wm-bg)"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </span>
      <span className={styles.text}>
        <span className={styles.name}>Yam Cha</span>
        <span className={styles.sub}>District · 饮茶区</span>
      </span>
    </span>
  );
}
