"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import site from "@/lib/site";
import Ticker from "./Ticker";
import Wordmark from "./Wordmark";
import styles from "./Navbar.module.css";

export default function Navbar({ user }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close drawer on route change, lock scroll while open
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href) => {
    if (href.includes("#")) return false; // in-page anchors never show as active
    return href === "/" ? pathname === "/" : pathname.startsWith(href);
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <Ticker />
      <nav className={styles.bar} aria-label="Main">
        <div className={`container ${styles.inner}`}>
          <Link href="/" className={styles.brand} aria-label={`${site.name} home`}>
            <Wordmark />
          </Link>

          <ul className={styles.links}>
            {site.nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={`${styles.link} ${isActive(l.href) ? styles.active : ""}`}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            {user ? (
              <Link href="/profile" className={styles.account} aria-label="Your profile" title={user.name}>
                {user.name?.[0]?.toUpperCase() || "•"}
              </Link>
            ) : (
              <Link href="/login" className={styles.signin}>
                Sign in
              </Link>
            )}
            <Link href="/#locations" className={`btn btn-primary ${styles.cta}`}>
              Find a table
            </Link>
            <button
              className={`${styles.burger} ${open ? styles.burgerOpen : ""}`}
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className={styles.drawer}
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
          >
            <ul className={styles.drawerLinks}>
              {site.nav.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link href={l.href} onClick={() => setOpen(false)}>
                    <span className={styles.drawerIndex}>0{i + 1}</span>
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>

            <motion.div
              className={styles.drawerFoot}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
            >
              <Link href={user ? "/profile" : "/login"} className={styles.drawerAccount} onClick={() => setOpen(false)}>
                {user ? `Your profile · ${user.name}` : "Sign in / Create account"} →
              </Link>
              {site.branches.map((b) => (
                <a key={b.id} href={`tel:${b.phone}`} className={styles.drawerCall}>
                  <small>Call {b.name}</small>
                  <span>{b.phoneDisplay}</span>
                </a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
