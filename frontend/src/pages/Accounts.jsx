import React, { useEffect, useState } from 'react';
import { getDashboardByEmail } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Accounts() {
  const email = localStorage.getItem('userEmail');
  const nav = useNavigate();
  const [accounts, setAccounts] = useState([]);
  const [err, setErr] = useState('');

  useEffect(() => {
    getDashboardByEmail(email)
      .then((r) => setAccounts(r.data.accounts || []))
      .catch((e) => setErr(e?.response?.data || e.message));
  }, [email]);

  return (
    <div>
      <div className="mb-4">
        <h2 className="text-xl font-semibold">Your Accounts</h2>
      </div>

      {err && <div className="text-red-600 mb-3">{err}</div>}

      <div>
        <h3 className="mt-2 mb-3 font-semibold">Account Details</h3>

        <table className="accounts-table w-full">
          <thead>
            <tr>
              <th>Account Number</th>
              <th>Account Type</th>
              <th>Balance</th>
              <th>Select</th> {/* NEW COLUMN */}
            </tr>
          </thead>

          <tbody>
            {accounts.map((acc) => (
              <tr key={acc.id}>
                <td>{acc.accountNumber}</td>
                <td>{acc.accountType}</td>
                <td className="font-semibold">{acc.balance}</td>

                {/* ⭐ NEW Select Button */}
                <td>
                  <button
                    onClick={() => {
                      localStorage.setItem(
                        "selectedAccountNumber",
                        acc.accountNumber
                      );
                      alert("Selected account: " + acc.accountNumber);
                    }}
                    className="px-3 py-1 bg-blue-600 text-white rounded"
                  >
                    Select
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-10 text-right">
          <button
            type="button"
            onClick={() => nav('/accounts/create')}
            className="create-account-btn"
          >
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
}
