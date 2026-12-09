"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { requestBooking } from "@/lib/actions/booking";
import { bookableDates, slotsFor, formatTime, MAX_GUESTS } from "@/lib/booking";
import site from "@/lib/site";
import styles from "./BookingForm.module.css";

const GROUPS = [
  { label: "Lunch", test: (t) => t < "15:00" },
  { label: "Afternoon", test: (t) => t >= "15:00" && t < "18:00" },
  { label: "Dinner", test: (t) => t >= "18:00" },
];

export default function BookingForm({ compact = false }) {
  const [state, action, pending] = useActionState(requestBooking, null);
  const v = state?.values || {};
  const e = state?.errors || {};

  const [branch, setBranch] = useState(v.branch || site.branches[0].id);
  const [guests, setGuests] = useState(Number(v.guests) || 2);
  const [dates, setDates] = useState([]);
  const [date, setDate] = useState(v.date || "");
  const [time, setTime] = useState(v.time || "");
  const [done, setDone] = useState(null);

  // dates depend on "now", so work them out in the browser only
  useEffect(() => {
    const d = bookableDates();
    setDates(d);
    setDate((cur) => (d.some((x) => x.iso === cur) ? cur : d[0]?.iso || ""));
  }, []);

  const slots = useMemo(() => (date ? slotsFor(date) : []), [date]);
  useEffect(() => {
    if (time && !slots.includes(time)) setTime("");
  }, [slots, time]);

  useEffect(() => {
    if (state?.ok) setDone(state);
  }, [state]);

  const b = site.branches.find((x) => x.id === branch);
  const picked = dates.find((d) => d.iso === date);

  if (done) {
    return (
      <motion.div className={`${styles.card} ${styles.success}`} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
        <svg className={styles.check} viewBox="0 0 52 52" aria-hidden="true">
          <motion.circle cx="26" cy="26" r="24" fill="none" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
          <motion.path d="M15 27l7 7 15-16" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 0.4 }} />
        </svg>
        <h3>Request sent!</h3>
        <p className={styles.ref}>
          Reference <strong>{done.ref}</strong>
        </p>
        {done.summary && (
          <p className={styles.sum}>
            Table for <b>{done.summary.guests}</b> at <b>{done.summary.branchName}</b>
            <br />
            {done.summary.when}
          </p>
        )}
        <p className={styles.note}>
          We&apos;ll contact you shortly to confirm. Need to change something? Call {b.name} on{" "}
          <a href={`tel:${b.phone}`}>{b.phoneDisplay}</a>.
        </p>
        <button className="btn btn-dark" onClick={() => setDone(null)}>
          Book another table
        </button>
      </motion.div>
    );
  }

  return (
    <form action={action} className={`${styles.card} ${compact ? styles.compact : ""}`} noValidate>
      {/* honeypot — hidden from people */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className={styles.hp} aria-hidden="true" />
      <input type="hidden" name="branch" value={branch} />
      <input type="hidden" name="guests" value={guests} />
      <input type="hidden" name="date" value={date} />
      <input type="hidden" name="time" value={time} />

      {/* ---------- Left: when & where ---------- */}
      <div className={styles.when}>
        <div className={styles.block}>
          <span className={styles.label}>Branch</span>
          <div className={styles.toggle} role="radiogroup" aria-label="Branch">
            {site.branches.map((x) => (
              <button
                type="button"
                key={x.id}
                role="radio"
                aria-checked={branch === x.id}
                className={branch === x.id ? styles.on : undefined}
                onClick={() => setBranch(x.id)}
              >
                {branch === x.id && <motion.span layoutId={`branch-pill-${compact}`} className={styles.pill} />}
                <span>{x.name}</span>
              </button>
            ))}
          </div>
          {e.branch && <small className={styles.err}>{e.branch}</small>}
        </div>

        <div className={styles.block}>
          <span className={styles.label}>Guests</span>
          <div className={styles.guests}>
            <button type="button" onClick={() => setGuests((g) => Math.max(1, g - 1))} disabled={guests <= 1} aria-label="Fewer guests">
              −
            </button>
            <motion.strong key={guests} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} aria-live="polite">
              {guests}
            </motion.strong>
            <button type="button" onClick={() => setGuests((g) => Math.min(MAX_GUESTS, g + 1))} disabled={guests >= MAX_GUESTS} aria-label="More guests">
              +
            </button>
            <span className={styles.people}>{guests === 1 ? "person" : "people"}</span>
          </div>
          {guests >= MAX_GUESTS && (
            <small className={styles.hint}>
              Bigger group? Call <a href={`tel:${b.phone}`}>{b.phoneDisplay}</a>
            </small>
          )}
          {e.guests && <small className={styles.err}>{e.guests}</small>}
        </div>

        <div className={styles.block}>
          <span className={styles.label}>Date</span>
          <div className={styles.dates}>
            {dates.length === 0 && <span className={styles.loading}>Loading dates…</span>}
            {dates.map((d) => (
              <button type="button" key={d.iso} onClick={() => setDate(d.iso)} className={date === d.iso ? styles.dateOn : undefined} aria-pressed={date === d.iso}>
                <b>{d.label}</b>
                <span>{d.sub}</span>
              </button>
            ))}
          </div>
          {e.date && <small className={styles.err}>{e.date}</small>}
        </div>

        <div className={styles.block}>
          <span className={styles.label}>Time</span>
          <AnimatePresence mode="wait">
            <motion.div key={date} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              {GROUPS.map((g) => {
                const list = slots.filter(g.test);
                if (!list.length) return null;
                return (
                  <div key={g.label} className={styles.slotGroup}>
                    <span>{g.label}</span>
                    <div className={styles.slots}>
                      {list.map((t) => (
                        <button type="button" key={t} onClick={() => setTime(t)} className={time === t ? styles.slotOn : undefined} aria-pressed={time === t}>
                          {formatTime(t)}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
          {e.time && <small className={styles.err}>{e.time}</small>}
        </div>
      </div>

      {/* ---------- Right: who ---------- */}
      <div className={styles.who}>
        <h3 className={styles.whoTitle}>Your details</h3>
        {state?.error && <div className={styles.alert}>{state.error}</div>}

        <label className={`${styles.field} ${e.name ? styles.bad : ""}`}>
          <span>Name</span>
          <input name="name" autoComplete="name" defaultValue={v.name} required />
          {e.name && <small className={styles.err}>{e.name}</small>}
        </label>
        <label className={`${styles.field} ${e.phone || e.contact ? styles.bad : ""}`}>
          <span>Phone</span>
          <input name="phone" type="tel" autoComplete="tel" placeholder="+880 1XXX-XXXXXX" defaultValue={v.phone} />
          {e.phone && <small className={styles.err}>{e.phone}</small>}
        </label>
        <label className={`${styles.field} ${e.email || e.contact ? styles.bad : ""}`}>
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" defaultValue={v.email} />
          {e.email && <small className={styles.err}>{e.email}</small>}
        </label>
        <p className={`${styles.or} ${e.contact ? styles.err : ""}`}>{e.contact || "Phone or email — whichever you prefer. We'll use it to confirm."}</p>

        <div className={styles.summary}>
          <span>{b.name}</span>
          <span>
            {guests} {guests === 1 ? "guest" : "guests"}
          </span>
          <span>{picked ? `${picked.label}${picked.label === "Today" || picked.label === "Tomorrow" ? "" : ` ${picked.sub}`}` : "—"}</span>
          <span>{time ? formatTime(time) : "Pick a time"}</span>
        </div>

        <button className={`btn btn-primary ${styles.submit}`} disabled={pending || !time}>
          {pending ? "Sending…" : time ? "Request this table" : "Choose a time first"}
        </button>
        <small className={styles.fine}>This is a request — we&apos;ll confirm by phone or email.</small>
      </div>
    </form>
  );
}
