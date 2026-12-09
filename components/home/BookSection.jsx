import BookingForm from "@/components/booking/BookingForm";
import BrandPattern from "@/components/BrandPattern";
import styles from "./BookSection.module.css";

export default function BookSection() {
  return (
    <section id="book" className={`section ${styles.book}`}>
      <BrandPattern tone="light" position="left" />
      <div className="container">
        <div className={styles.head}>
          <span className="eyebrow">Reservations</span>
          <h2 className={styles.title}>
            Save us a <span className="text-pink">seat.</span>
          </h2>
          <p>Tell us when and how many — we&apos;ll keep a table warm.</p>
        </div>
        <BookingForm compact />
      </div>
    </section>
  );
}
