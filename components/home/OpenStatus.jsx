"use client";

import { useEffect, useState } from "react";
import { openStatus } from "@/lib/hours";
import styles from "./Locations.module.css";

// Rendered on the client only so it always reflects the visitor's current time
export default function OpenStatus() {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const tick = () => setStatus(openStatus());
    tick();
    const t = setInterval(tick, 60_000);
    return () => clearInterval(t);
  }, []);

  if (!status) return <span className={styles.status}>&nbsp;</span>;
  return (
    <span className={`${styles.status} ${status.open ? styles.isOpen : styles.isClosed}`}>
      <i aria-hidden="true" />
      {status.label}
    </span>
  );
}
