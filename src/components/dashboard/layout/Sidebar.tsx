"use client";

import styles from "./layout.module.css";

interface Props {
  active: string;
  onNavigate: (key: string) => void;
}

const items = [
  { key: "dashboard", label: "Dashboard" },
  { key: "facilities", label: "Facilities" },
  { key: "needs", label: "Needs" },
  { key: "donors", label: "Donors" },
  { key: "finance", label: "Finance" },
  { key: "system", label: "System Log" },
];

export default function Sidebar({ active, onNavigate }: Props) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <div className={styles.logo}>CB</div>
        <div>
          <div className={styles.brandName}>CareBridge</div>
          <div className={styles.brandSub}>Admin Portal</div>
        </div>
      </div>

      <nav className={styles.nav}>
        {items.map((item) => (
          <button
            key={item.key}
            onClick={() => onNavigate(item.key)}
            className={`${styles.navItem} ${
              active === item.key ? styles.active : ""
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className={styles.sidebarFooter}>
        <div className={styles.statusDot} />
        <span>System Online</span>
      </div>
    </aside>
  );
}