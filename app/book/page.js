import BookingForm from "@/components/booking/BookingForm";
import site from "@/lib/site";
import BrandPattern from "@/components/BrandPattern";
import styles from "./book.module.css";

export const metadata = {
  title: "Book a table",
  description: "Request a table at Yum Cha District, Gulshan or Dhanmondi. Pick a date, time and party size — we'll confirm by phone or email.",
};

export default function BookPage() {
  return (
    <section className={styles.page}>
      <div className={styles.patternBand}>
        <BrandPattern tone="pink" position="right" />
      </div>
      <div className="container">
        <div className={styles.head}>
          <span className={`eyebrow ${styles.eyebrow}`}>Reservations</span>
          <h1 className={styles.title}>
            Book a <span className="text-hi">table.</span>
          </h1>
          <p className={styles.sub}>
            Pick a branch, a time and how many of you are coming. We&apos;ll confirm by phone or email. Open{" "}
            {site.hours.map((h) => `${h.days.toLowerCase()} ${h.open}–${h.close}`).join(", ")}.
          </p>
        </div>
        <BookingForm />
      </div>
      <span className={styles.bg} aria-hidden="true">
        订座
      </span>
    </section>
  );
}
