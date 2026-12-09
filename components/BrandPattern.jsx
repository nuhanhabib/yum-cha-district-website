/* eslint-disable @next/next/no-img-element */
import styles from "./BrandPattern.module.css";

/**
 * The brand's tone-on-tone background: the logo symbol blown up huge,
 * like on their packaging and menus. Sits behind a section's content.
 *   tone: "pink" (darker pink lines on pink) | "light" (pale grey on white)
 *   position: where the giant symbol is anchored
 */
export default function BrandPattern({ tone = "pink", position = "center", spin = false }) {
  return (
    <div className={`${styles.wrap} ${styles[tone]} ${styles[position]}`} aria-hidden="true">
      <img src="/brand/symbol-dark.svg" alt="" className={spin ? styles.spin : styles.drift} draggable={false} />
    </div>
  );
}
