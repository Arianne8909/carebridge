"use client";

import styles from "./needs.components.module.css";

interface Need {
  id: number;
  title: string;
  category: string;
  urgency: string;
  amount?: number;
  children_count?: number;
  priority_score?: number;
  total_donated?: number;
  status: string;
  created_at?: string;
  fulfillment_proof?: string;
  facility?: {
    name?: string;
    city?: string;
    contact_email?: string;
  };
}

interface Props {
  need: Need | null;
  open: boolean;
  onClose: () => void;
}

export default function NeedDetailDrawer({
  need,
  open,
  onClose,
}: Props) {
  if (!need) return null;

  return (
    <div className={`${styles.overlay} ${open ? styles.open : ""}`}>
      <div className={styles.drawer}>
        <div className={styles.header}>
          <h3>{need.title}</h3>
          <button onClick={onClose}>✕</button>
        </div>

        <div className={styles.body}>
          <div className={styles.block}>
            <h4>Overview</h4>
            <p>Category: {need.category}</p>
            <p>Urgency: {need.urgency}</p>
            <p>Status: {need.status}</p>
          </div>

          <div className={styles.block}>
            <h4>Details</h4>
            <p>Amount: ₦{need.amount?.toLocaleString() || 0}</p>
            <p>Children: {need.children_count || "—"}</p>
            <p>Priority Score: {need.priority_score || "—"}</p>
            <p>Total Donated: ₦{need.total_donated?.toLocaleString() || 0}</p>
          </div>

          <div className={styles.block}>
            <h4>Facility</h4>
            <p>{need.facility?.name || "—"}</p>
            <p>{need.facility?.city || "—"}</p>
            <p>{need.facility?.contact_email || "—"}</p>
          </div>

          {need.fulfillment_proof && (
            <div className={styles.block}>
              <h4>Proof</h4>
              <a
                href={need.fulfillment_proof}
                target="_blank"
                rel="noreferrer"
                className={styles.link}
              >
                View Fulfillment Proof →
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}