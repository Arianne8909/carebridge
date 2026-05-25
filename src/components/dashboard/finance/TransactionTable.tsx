'use client';

import styles from './finance.components.module.css';

export interface Transaction {
  id: number;
  reference: string;
  donor_name: string;
  facility_name: string;
  amount: number;
  fee: number;
  net: number;
  method: string;
  status: string;
  created_at: string;
}

interface Props {
  transactions: Transaction[];
  onView?: (id: number) => void;
}

export default function TransactionTable({ transactions, onView }: Props) {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Ref</th>
            <th>Donor</th>
            <th>Facility</th>
            <th>Gross</th>
            <th>Fee</th>
            <th>Net</th>
            <th>Method</th>
            <th>Status</th>
            <th>Date</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {transactions.length === 0 ? (
            <tr>
              <td colSpan={10} className={styles.empty}>
                No transactions found
              </td>
            </tr>
          ) : (
            transactions.map((t) => (
              <tr key={t.id}>
                <td className={styles.mono}>{t.reference}</td>
                <td>{t.donor_name}</td>
                <td>{t.facility_name}</td>
                <td>₦{t.amount.toLocaleString()}</td>
                <td className={styles.muted}>₦{t.fee.toLocaleString()}</td>
                <td>₦{t.net.toLocaleString()}</td>
                <td>
                  <span className={styles.badge}>{t.method}</span>
                </td>
                <td>
                  <span className={`${styles.badge} ${styles[t.status]}`}>
                    {t.status}
                  </span>
                </td>
                <td>{new Date(t.created_at).toLocaleDateString()}</td>
                <td>
                  <button
                    className={styles.viewBtn}
                    onClick={() => onView?.(t.id)}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}