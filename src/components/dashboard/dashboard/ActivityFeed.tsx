"use client";

import styles from "./dashboard.components.module.css";

interface Activity {
  icon: string;
  title: string;
  time: string;
}

export default function ActivityFeed({ activities }: { activities: Activity[] }) {
  return (
    <div className={styles.section}>
      <h2 className={styles.sectionTitle}>Recent Activity</h2>

      <div className={styles.feed}>
        {activities.length === 0 && (
          <p className={styles.empty}>No recent activity</p>
        )}

        {activities.map((a, i) => (
          <div key={i} className={styles.activityItem}>
            <div className={styles.icon}>{a.icon}</div>
            <div>
              <p className={styles.activityText}>{a.title}</p>
              <span className={styles.activityTime}>{a.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}