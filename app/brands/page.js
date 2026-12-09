import Link from "next/link";
import DishArt from "@/components/DishArt";
import Press from "@/components/press/Press";
import Ticker from "@/components/Ticker";
import BrandPattern from "@/components/BrandPattern";
import { menu } from "@/data/menu";
import { news } from "@/data/news";
import site from "@/lib/site";
import styles from "./brands.module.css";

export const metadata = {
  title: "Our brands",
  description: "Yum Cha District, the Pan-Asian love affair since 2017, and Mamagocho, our Thai fusion restaurant since 2024.",
};

const pick = (s) => menu.find((m) => m.slug === s);

export default function BrandsPage() {
  const [ycd, mama] = site.brands;
  const ycdDishes = ["hargao", "wonton-in-chili-oil", "naga-prawn"].map(pick).filter(Boolean);

  return (
    <>
      <section className={styles.hero}>
        <BrandPattern tone="pink" position="center" />
        <div className="container above-pattern">
          <span className={`eyebrow ${styles.eyebrow}`}>Our brands</span>
          <h1 className={styles.title}>
            One family.
            <br />
            <span className="text-hi">Two love affairs.</span>
          </h1>
        </div>
      </section>

      <section className={styles.split} aria-label="Our restaurants">
        {/* Yum Cha District */}
        <article className={`${styles.brand} ${styles.ycd}`}>
          <span className={styles.since}>Est. {ycd.since}</span>
          <div className={styles.art} aria-hidden="true">
            {ycdDishes.map((d, i) => (
              <span key={d.slug} className={styles[`float${i}`]}>
                <DishArt dish={d} size={200} />
              </span>
            ))}
          </div>
          <div className={styles.body}>
            <span className={styles.zh}>{site.localNames.zh}</span>
            <h2>{ycd.name}</h2>
            <p className={styles.line}>{ycd.line}</p>
            <p className={styles.text}>
              A modern take on the Cantonese tea house: dim sum from the classics to our own creations, a full Pan-Asian
              menu and plenty of heat. Two branches in Gulshan and Dhanmondi.
            </p>
            <div className={styles.ctas}>
              <Link href="/menu" className="btn btn-primary">
                See the menu
              </Link>
              <Link href="/#locations" className={`btn btn-ghost ${styles.ghost}`}>
                <span>Find us</span>
              </Link>
            </div>
          </div>
        </article>

        {/* Mamagocho */}
        <article className={`${styles.brand} ${styles.mama}`}>
          <span className={styles.since}>Est. {mama.since}</span>
          <div className={styles.mamaArt} aria-hidden="true">
            <span className={styles.sun} />
            <span className={styles.thai}>ไทย</span>
          </div>
          <div className={styles.body}>
            <span className={styles.zh}>Sister restaurant</span>
            <h2>{mama.name}</h2>
            <p className={styles.line}>{mama.line}</p>
            <p className={styles.text}>
              Our Thai fusion kitchen, opened in {mama.since}. Bold Thai flavours with a modern twist, served in a room of
              hanging lights and sheer curtains.
            </p>
            <div className={styles.ctas}>
              <a href={mama.url} target="_blank" rel="noopener noreferrer" className={`btn ${styles.mamaBtn}`}>
                Visit mamagocho.com ↗
              </a>
            </div>
          </div>
        </article>
      </section>

      <Ticker variant="light" items={["Yum Cha District", "Since 2017", "Mamagocho", "Since 2024", "Made in Dhaka"]} />

      <Press items={news} title="What people are saying" id="press" />
    </>
  );
}
