"use client";

import styles from "./dashboard.components.module.css";

interface Need {
  id: number;
  title: string;
  facility: string;
  category: string;
  urgency: string;
  amount: string;
  status: string;
}

export default function NeedsTable({ needs }: { needs: Need[] }) {
  return (
    <div className={styles.section}>
      <h2 className={styles.sectionTitle}>Urgent Needs</h2>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Need</th>
            <th>Facility</th>
            <th>Category</th>
            <th>Urgency</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {needs.length === 0 && (
            <tr>
              <td colSpan={6} className={styles.empty}>
                No urgent needs
              </td>
            </tr>
          )}

          {needs.map((n) => (
            <tr key={n.id}>
              <td>{n.title}</td>
              <td>{n.facility}</td>
              <td>{n.category}</td>
              <td>
                <span className={`${styles.badge} ${styles[n.urgency.toLowerCase()]}`}>
                  {n.urgency}
                </span>
              </td>
              <td>{n.amount}</td>
              <td>{n.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}