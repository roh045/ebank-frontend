import React, { useEffect, useState } from 'react';
import { getDashboardByEmail } from '../services/api';
import '../App.css';

export default function Dashboard() {
  const email = localStorage.getItem('userEmail');
  const [data, setData] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    if (!email) return;

    getDashboardByEmail(email)
      .then((r) => setData(r.data))
      .catch((e) => setErr(e?.response?.data || e.message));
  }, [email]);

  if (err) return <div className="text-red-600">{err}</div>;
  if (!data) return <div>Loading...</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

      {/* ======================== LEFT SIDE ========================= */}
      <div className="md:col-span-2 bg-white p-4 rounded shadow">

        {/* Welcome Banner */}
        <div className="dashboard-welcome">
          <h2 className="dashboard-title">Welcome, <span>{data.name}</span></h2>
          <p className="dashboard-sub">Here is your latest account & loan summary</p>
        </div>

        {/* User Details Table */}
        <table className="dashboard-table mt-4">
          <tbody>
            <tr>
              <td className="font-semibold text-gray-700">Email ID</td>
              <td>{data.email}</td>
            </tr>
            <tr>
              <td className="font-semibold text-gray-700">Total Accounts</td>
              <td>{data.accounts?.length || 0}</td>
            </tr>
            <tr>
              <td className="font-semibold text-gray-700">Total Balance</td>
              <td>₹ {data.totalBalance}</td>
            </tr>
            <tr>
              <td className="font-semibold text-gray-700">Recent Transactions</td>
              <td>{data.recentTransactions?.length || 0}</td>
            </tr>
            <tr>
              <td className="font-semibold text-gray-700">Active Loans</td>
              <td>{data.loans?.length || 0}</td>
            </tr>
          </tbody>
        </table>

        {/* ======================== ACCOUNT LIST ========================= */}
        <h3 className="mt-6 font-semibold">Accounts</h3>

        <table className="accounts-table">
          <thead>
            <tr>
              <th>Account Number</th>
              <th>Account Type</th>
              <th>Account Balance</th>
            </tr>
          </thead>
          <tbody>
            {data.accounts?.map((acc) => (
              <tr key={acc.id}>
                <td>{acc.accountNumber}</td>
                <td>{acc.accountType}</td>
                <td className="font-semibold">₹ {acc.balance}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* ======================== LOANS SECTION ========================= */}
        <h3 className="mt-6 font-semibold">Loans</h3>

        <table className="accounts-table">
          <thead>
            <tr>
              <th>Loan Type</th>
              <th>Principal</th>
              <th>Outstanding</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {data.loans?.length > 0 ? (
              data.loans.map((loan) => (
                <tr key={loan.id}>
                  <td>{loan.loanType || "Loan"}</td>
                  <td>₹ {loan.principal}</td>
                  <td>₹ {loan.outstandingBalance}</td>
                  <td>{loan.status}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center text-gray-500">
                  No loans found
                </td>
              </tr>
            )}
          </tbody>
        </table>

      </div>

      {/* ======================== RIGHT SIDE ========================= */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold">Recent Transactions</h3>

        <table className="transactions-table">
          <thead>
            <tr>
              <th>Transaction Type</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Time</th>
            </tr>
          </thead>

          <tbody>
            {data.recentTransactions?.length > 0 ? (
              data.recentTransactions.map((t) => {
                const date = new Date(t.date);
                return (
                  <tr key={t.id}>
                    <td>{t.type}</td>
                    <td>₹ {t.amount}</td>
                    <td>{date.toLocaleDateString()}</td>
                    <td>{date.toLocaleTimeString()}</td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="4" className="text-center text-gray-500">
                  No recent transactions
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}
