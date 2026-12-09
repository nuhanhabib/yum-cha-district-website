import DishArt from "@/components/DishArt";
import { menu } from "@/data/menu";
import styles from "./Auth.module.css";

const hero = menu.find((m) => m.slug === "hargao");
const side = menu.find((m) => m.slug === "wonton-in-chili-oil");

export default function AuthShell({ title, accent, lead, perks, children }) {
  return (
    <section className={styles.shell}>
      <div className={styles.art}>
        <div className={styles.artInner}>
          <h1 className={styles.title}>
            {title} <span className="text-yellow">{accent}</span>
          </h1>
          <p className={styles.lead}>{lead}</p>
          {perks && (
            <ul className={styles.perks}>
              {perks.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
        </div>
        <div className={styles.plates} aria-hidden="true">
          <span className={styles.p1}>
            <DishArt dish={hero} size={320} />
          </span>
          <span className={styles.p2}>
            <DishArt dish={side} size={200} />
          </span>
        </div>
      </div>
      <div className={styles.formSide}>{children}</div>
    </section>
  );
}
