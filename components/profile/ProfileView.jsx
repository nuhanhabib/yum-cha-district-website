"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { logout } from "@/lib/actions/auth";
import site from "@/lib/site";
import Overview from "./Overview";
import SavedTables from "./SavedTables";
import Favourites from "./Favourites";
import Settings from "./Settings";
import styles from "./Profile.module.css";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "tables", label: "Saved tables" },
  { id: "favourites", label: "Favourites" },
  { id: "settings", label: "Settings" },
];

export default function ProfileView({ user, items }) {
  const [tab, setTab] = useState("overview");
  const branch = site.branches.find((b) => b.id === user.favoriteBranch) || site.branches[0];
  const since = user.createdAt ? new Date(user.createdAt).toLocaleDateString("en-GB", { month: "long", year: "numeric" }) : null;
  const first = user.name.split(" ")[0];

  return (
    <div className={styles.page}>
      <header className={styles.banner}>
        <div className={`container ${styles.bannerInner}`}>
          <div className={styles.who}>
            <span className={styles.avatar} aria-hidden="true">
              {first[0]?.toUpperCase()}
            </span>
            <div>
              <span className="eyebrow">Your profile</span>
              <h1>
                Hi, <span className="text-yellow">{first}</span>
              </h1>
              {since && <p>Member since {since}</p>}
            </div>
          </div>
          <div className={styles.bannerSide}>
            <ul className={styles.stats}>
              <li>
                <strong>{user.savedTables.length}</strong>
                <span>Saved tables</span>
              </li>
              <li>
                <strong>{user.favorites.length}</strong>
                <span>Favourites</span>
              </li>
              <li>
                <strong>{branch.name}</strong>
                <span>Usual branch</span>
              </li>
            </ul>
            <form action={logout}>
              <button className={styles.signout}>Sign out</button>
            </form>
          </div>
        </div>

        <nav className={`container ${styles.tabs}`} role="tablist" aria-label="Profile sections">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              className={tab === t.id ? styles.tabOn : undefined}
              onClick={() => setTab(t.id)}
            >
              {t.label}
              {tab === t.id && <motion.span layoutId="profile-tab" className={styles.tabLine} />}
            </button>
          ))}
        </nav>
      </header>

      <div className={`container ${styles.body}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            {tab === "overview" && <Overview user={user} items={items} branch={branch} go={setTab} />}
            {tab === "tables" && <SavedTables tables={user.savedTables} items={items} />}
            {tab === "favourites" && <Favourites favorites={user.favorites} items={items} />}
            {tab === "settings" && <Settings user={user} />}
          </motion.div>
        </AnimatePresence>
      </div>

      <p className={styles.help}>
        Need help with your account? Email <a href={`mailto:${site.email}`}>{site.email}</a> ·{" "}
        <Link href="/menu">Back to the menu</Link>
      </p>
    </div>
  );
}
