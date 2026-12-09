import TableBuilder from "@/components/table/TableBuilder";
import { getMenu } from "@/lib/menu";
import { getSession } from "@/lib/auth";
import styles from "./table.module.css";

export const metadata = {
  title: "Set your own table",
  description: "Build your Yum Cha District table: pick dishes, set the number of guests and see the total before you call or message us.",
};

export default async function TablePage() {
  const { categories, items } = await getMenu();
  const session = await getSession();

  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <span className={`eyebrow ${styles.eyebrow}`}>Plan your visit</span>
          <h1 className={styles.title}>
            Set your own <span className="text-yellow">table.</span>
          </h1>
          <p className={styles.sub}>
            Pick your dishes, tell us how many are coming and see the total. When it looks right, call or send the list to
            your branch.
          </p>
        </div>
      </section>
      <TableBuilder categories={categories} items={items} loggedIn={!!session} />
    </>
  );
}
