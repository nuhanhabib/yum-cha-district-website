import FlipBook from "@/components/menu/FlipBook";
import FullMenu from "@/components/menu/FullMenu";
import Ticker from "@/components/Ticker";
import BrandPattern from "@/components/BrandPattern";
import { getMenu } from "@/lib/menu";
import site from "@/lib/site";
import styles from "./menu.module.css";

export const metadata = {
  title: "Menu",
  description: "Dim sum, soups, rice & noodles, wok dishes, seafood, drinks and desserts. Full Yum Cha District menu with prices.",
};

export default async function MenuPage() {
  const { categories, items } = await getMenu();

  return (
    <>
      <section className={styles.hero}>
        <BrandPattern tone="pink" position="top" />
        <div className={`container above-pattern ${styles.head}`}>
          <span className={`eyebrow ${styles.eyebrow}`}>The menu</span>
          <h1 className={styles.title}>
            Open the <span className="text-hi">book.</span>
          </h1>
          <p className={styles.sub}>
            Flip through our chapters — or scroll down to search everything. {site.vatNote}
          </p>
        </div>
        <div className="container above-pattern">
          <FlipBook categories={categories} items={items} />
        </div>
        <span className={styles.bgWord} aria-hidden="true">
          菜单
        </span>
      </section>

      <Ticker
        variant="light"
        items={["Browse everything", "Search by name", "Filter by heat", "Veg options", "Signatures marked ★"]}
      />

      <div className={`container ${styles.browseHead}`}>
        <span className="eyebrow">À la carte</span>
        <h2>Browse everything</h2>
      </div>
      <FullMenu categories={categories} items={items} vatNote={site.vatNote} />
    </>
  );
}
