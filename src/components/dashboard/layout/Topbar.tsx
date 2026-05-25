"use client";

import styles from "./layout.module.css";

interface Props {
  title: string;
  user?: string;
  onAuthClick: () => void;
}

export default function Topbar({ title, user, onAuthClick }: Props) {
  return (
    <header className={styles.topbar}>
      <div>
        <h1 className={styles.pageTitle}>{title}</h1>
        <p className={styles.pageSub}>
          CareBridge Admin Dashboard
        </p>
      </div>

      <div className={styles.topbarRight}>
        <div className={styles.clock} id="clock" />

        <button className={styles.authBtn} onClick={onAuthClick}>
          {user ? `Logout (${user})` : "Sign in"}
        </button>
      </div>
    </header>
  );
}