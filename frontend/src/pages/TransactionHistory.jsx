import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getTransactionsByAccount } from '../services/api';

export default function TransactionHistory() {
  const { accountId } = useParams();
  const [txns, setTxns] = useState([]);
  const [err, setErr] = useState('');

  useEffect(() => {
    getTransactionsByAccount(accountId)
      .then((r) => setTxns(r.data))
      .catch((e) => setErr(e?.response?.data || e.message));
  }, [accountId]);

  if (err) return <div className="text-red-600">{err}</div>;

  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="text-lg font-semibold mb-3">
        Transactions for Account {accountId}
      </h3>

      <ul className="space-y-2">
        {txns.map((t) => (
          <li key={t.id} className="flex justify-between">
            <div>
              {t.type} — {t.amount}
            </div>
            <div className="text-sm text-gray-500">
              {new Date(t.date).toLocaleString()}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
