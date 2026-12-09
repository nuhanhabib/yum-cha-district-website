import Reveal from "@/components/Reveal";
import site from "@/lib/site";
import OpenStatus from "./OpenStatus";
import styles from "./Locations.module.css";

export default function Locations() {
  return (
    <section id="locations" className={`section ${styles.locations}`}>
      <div className="container">
        <div className={styles.head}>
          <div>
            <span className="eyebrow">Locations & hours</span>
            <h2 className={styles.title}>
              Come hungry.
              <br />
              <span className="text-maroon">Leave happy.</span>
            </h2>
          </div>
          <div className={styles.hours}>
            {site.hours.map((h) => (
              <div key={h.days}>
                <span>{h.days}</span>
                <strong>
                  {h.open} – {h.close}
                </strong>
              </div>
            ))}
            <small>Kitchen closes at {site.kitchenCloses}</small>
          </div>
        </div>

        <div className={styles.grid}>
          {site.branches.map((b, i) => (
            <Reveal key={b.id} delay={i * 0.12} className={styles.card}>
              <div className={styles.cardTop}>
                <span className={styles.no}>0{i + 1}</span>
                <OpenStatus />
              </div>
              <h3 className={styles.name}>{b.name}</h3>
              <address className={styles.address}>{b.address}</address>

              <div className={styles.actions}>
                <a href={`tel:${b.phone}`} className="btn btn-primary">
                  Call {b.phoneDisplay}
                </a>
                <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
                  Directions ↗
                </a>
              </div>
              <a href="/book" className={styles.fb}>
                Book a table →
              </a>{" "}
              <a href={b.facebook} target="_blank" rel="noopener noreferrer" className={styles.fb} style={{ marginLeft: 16 }}>
                Facebook →
              </a>

              <span className={styles.bigName} aria-hidden="true">
                {b.name}
              </span>
            </Reveal>
          ))}
        </div>

        <p className={styles.note}>
          Questions, group bookings or events? Email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>
    </section>
  );
}
