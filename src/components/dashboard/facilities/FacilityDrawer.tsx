"use client";

import styles from "./facilities.components.module.css";

interface Facility {
  id: number;
  name: string;
  city?: string;
  country?: string;
  description?: string;
  contact_email?: string;
  contact_phone?: string;
  status: string;
  created_at?: string;
}

interface Props {
  facility: Facility | null;
  open: boolean;
  onClose: () => void;
  onVerify: (id: number) => void;
  onSuspend: (id: number) => void;
}

export default function FacilityDrawer({
  facility,
  open,
  onClose,
  onVerify,
  onSuspend,
}: Props) {
  if (!facility) return null;

  return (
    <div className={`${styles.drawerOverlay} ${open ? styles.open : ""}`}>
      <div className={styles.drawer}>
        <div className={styles.drawerHeader}>
          <h3>{facility.name}</h3>
          <button onClick={onClose}>✕</button>
        </div>

        <div className={styles.drawerBody}>
          <div className={styles.block}>
            <h4>Info</h4>
            <p>{facility.description || "No description"}</p>
          </div>

          <div className={styles.block}>
            <h4>Location</h4>
            <p>
              {[facility.city, facility.country].filter(Boolean).join(", ") || "—"}
            </p>
          </div>

          <div className={styles.block}>
            <h4>Contact</h4>
            <p>{facility.contact_email || "—"}</p>
            <p>{facility.contact_phone || "—"}</p>
          </div>

          <div className={styles.block}>
            <h4>Status</h4>
            <p>{facility.status}</p>
          </div>
        </div>

        <div className={styles.drawerActions}>
          {facility.status !== "verified" && (
            <button
              className={styles.approve}
              onClick={() => onVerify(facility.id)}
            >
              Verify Facility
            </button>
          )}

          <button
            className={styles.danger}
            onClick={() => onSuspend(facility.id)}
          >
            Suspend
          </button>
        </div>
      </div>
    </div>
  );
}