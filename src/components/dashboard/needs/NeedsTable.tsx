"use client";

import styles from "./needs.components.module.css";

interface Need {
  id: number;
  title: string;
  facility_name?: string;
  category: string;
  urgency: string;
  amount?: number;
  children_count?: number;
  priority_score?: number;
  status: string;
  created_at?: string;
}

interface Props {
  needs: Need[];
  onView: (id: number) => void;
}

export default function NeedsTable({ needs, onView }: Props) {
  return (
    <div className={styles.section}>
      <h2 className={styles.title}>Needs</h2>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Priority</th>
            <th>Need</th>
            <th>Facility</th>
            <th>Category</th>
            <th>Urgency</th>
            <th>Status</th>
            <th>Age</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {needs.length === 0 && (
            <tr>
              <td colSpan={8} className={styles.empty}>
                No needs found
              </td>
            </tr>
          )}

          {needs.map((n) => (
            <tr key={n.id}>
              <td>
                <div
                  className={`${styles.score} ${
                    (n.priority_score || 0) >= 70
                      ? styles.high
                      : (n.priority_score || 0) >= 40
                      ? styles.medium
                      : styles.low
                  }`}
                >
                  {n.priority_score ?? "—"}
                </div>
              </td>

              <td>
                <div className={styles.name}>{n.title}</div>
                <div className={styles.sub}>
                  ₦{n.amount?.toLocaleString() || 0} · {n.children_count || "?"} children
                </div>
              </td>

              <td>{n.facility_name || "—"}</td>

              <td>
                <span className={styles.badge}>{n.category}</span>
              </td>

              <td>
                <span
                  className={`${styles.badge} ${
                    styles[n.urgency?.toLowerCase()]
                  }`}
                >
                  {n.urgency}
                </span>
              </td>

              <td>{n.status}</td>

              <td>
                {n.created_at
                  ? new Date(n.created_at).toLocaleDateString()
                  : "—"}
              </td>

              <td>
                <button
                  className={styles.viewBtn}
                  onClick={() => onView(n.id)}
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}