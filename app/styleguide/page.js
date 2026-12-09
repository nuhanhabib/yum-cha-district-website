import Ticker from "@/components/Ticker";
import Logo from "@/components/Logo";
import { menu, formatPrice } from "@/data/menu";
import styles from "./styleguide.module.css";

export const metadata = { title: "Style guide", robots: { index: false } };

const swatches = [
  ["Pink 950", "--pink-950"],
  ["Pink 900", "--pink-900"],
  ["Pink 800 · pattern", "--pink-800"],
  ["Pink 700 · background", "--pink-700"],
  ["Pink 600 · text", "--pink-600"],
  ["Pink 500 · logo", "--pink-500"],
  ["Pink 200", "--pink-200"],
  ["Pink 100", "--pink-100"],
  ["Blush", "--blush"],
  ["Mist", "--mist"],
  ["Ink", "--ink"],
  ["Gold", "--gold"],
];

// Internal page for reviewing the design system. Not linked in the navbar.
export default function StyleGuide() {
  const sample = menu.filter((m) => m.featured).slice(0, 4);

  return (
    <div className={styles.page}>
      <div className="container">
        <span className="eyebrow">Design system</span>
        <h1 className={styles.h1}>Style guide</h1>

        <h2 className={styles.h2}>Colour</h2>
        <div className={styles.swatches}>
          {swatches.map(([name, v]) => (
            <div key={v} className={styles.swatch}>
              <span style={{ background: `var(${v})` }} />
              <strong>{name}</strong>
              <code>{v}</code>
            </div>
          ))}
        </div>

        <h2 className={styles.h2}>Type</h2>
        <p className="display" style={{ fontSize: "var(--fs-hero)" }}>
          Truffle <span className="text-pink">Hargao</span>
        </p>
        <p className="display" style={{ fontSize: "var(--fs-2xl)" }}>
          Every night has a mood
        </p>
        <p style={{ maxWidth: "60ch" }}>
          Body copy in Manrope. Classic translucent prawn dumplings, steamed to order and served in bamboo.
        </p>
        <p className="bn" style={{ fontSize: "var(--fs-lg)" }}>
          ইয়াম চা ডিস্ট্রিক্ট — ঢাকার ডিম সাম
        </p>
        <p className="outline-text" style={{ fontSize: "var(--fs-2xl)" }}>
          Wok hei since 2017
        </p>

        <h2 className={styles.h2}>Buttons & chips</h2>
        <div className={styles.row}>
          <button className="btn btn-primary">Primary</button>
          <button className="btn btn-dark">Dark</button>
          <button className="btn btn-ghost">
            <span>Ghost</span>
          </button>
        </div>
        <div className={styles.row}>
          <span className="chip chip-star">★ Signature</span>
          <span className="chip chip-hot">🌶 Hot</span>
          <span className="chip chip-mild">Mild</span>
          <span className="chip chip-veg">Veg</span>
          <span className="chip">5 pcs</span>
        </div>

        <h2 className={styles.h2}>Logo</h2>
        <div className={styles.row}>
          <Logo height={160} />
          <Logo layout="horizontal" height={56} />
          <div className={styles.darkBox}>
            <Logo variant="white" height={160} />
          </div>
          <div className={styles.darkBox} style={{ background: "#0b0f17" }}>
            <Logo variant="pinkwhite" height={160} />
          </div>
        </div>

        <h2 className={styles.h2}>Menu data sample</h2>
        <ul className={styles.sample}>
          {sample.map((m) => (
            <li key={m.slug}>
              <span>{m.name}</span>
              <strong>{formatPrice(m.price)}</strong>
            </li>
          ))}
        </ul>
      </div>

      <div style={{ marginTop: "var(--space-12)" }}>
        <Ticker />
        <Ticker variant="light" reverse />
      </div>
    </div>
  );
}
