"use client";

import styles from "./facilities.components.module.css";

interface Facility {
  id: number;
  name: string;
  city?: string;
  country?: string;
  status: string;
  children_count?: number;
  contact_email?: string;
  created_at?: string;
}

interface Props {
  facilities: Facility[];
  onView: (id: number) => void;
  onVerify: (id: number) => void;
  onSuspend: (id: number) => void;
}

export default function FacilityTable({
  facilities,
  onView,
  onVerify,
  onSuspend,
}: Props) {
  return (
    <div className={styles.section}>
      <h2 className={styles.title}>Facilities</h2>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Location</th>
            <th>Children</th>
            <th>Status</th>
            <th>Submitted</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {facilities.length === 0 && (
            <tr>
              <td colSpan={6} className={styles.empty}>
                No facilities found
              </td>
            </tr>
          )}

          {facilities.map((f) => (
            <tr key={f.id}>
              <td>
                <div className={styles.name}>{f.name}</div>
                <div className={styles.sub}>{f.contact_email}</div>
              </td>

              <td>{[f.city, f.country].filter(Boolean).join(", ") || "—"}</td>

              <td>{f.children_count ?? "—"}</td>

              <td>
                <span className={`${styles.badge} ${styles[f.status.toLowerCase()]}`}>
                  {f.status}
                </span>
              </td>

              <td>{f.created_at ? new Date(f.created_at).toLocaleDateString() : "—"}</td>

              <td>
                <div className={styles.actions}>
                  <button onClick={() => onView(f.id)}>View</button>

                  {f.status !== "verified" && (
                    <button
                      className={styles.approve}
                      onClick={() => onVerify(f.id)}
                    >
                      Verify
                    </button>
                  )}

                  <button
                    className={styles.danger}
                    onClick={() => onSuspend(f.id)}
                  >
                    Suspend
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}