import React, { useState } from "react";
import { getLoansByAccount } from "../services/api";
import { Link } from "react-router-dom";
import "../App.css";

export default function LoanList() {
  const storedAcc = localStorage.getItem("selectedAccount") || "";
  const [accountNumber, setAccountNumber] = useState(storedAcc);
  const [loans, setLoans] = useState([]);
  const [msg, setMsg] = useState("");

  async function loadLoans() {
    try {
      const res = await getLoansByAccount(accountNumber);
      setLoans(res.data);

      if (res.data.length === 0) setMsg("No loans found");
      else setMsg("");
    } catch (e) {
      setMsg("Failed to load loans");
    }
  }

  return (
    <div className="loan-page-container">

      {/* Page Title */}
      <h2 className="page-title">My Loans</h2>

      {/* Search Box */}
      <div className="loan-card">

        <label className="txn-label">Account Number</label>
        <input
          className="txn-input"
          value={accountNumber}
          onChange={(e) => setAccountNumber(e.target.value)}
          placeholder="Enter account number"
        />

        <button className="search-btn" onClick={loadLoans}>
  Search Loans
</button>


        {msg && <p className="txn-msg">{msg}</p>}
      </div>

      {/* Loans Table */}
      <table className="accounts-table">
        <thead>
          <tr>
            <th>Loan Type</th>
            <th>Principal</th>
            <th>Outstanding</th>
            <th>Status</th>
            <th>View</th>
          </tr>
        </thead>

        <tbody>
          {loans.length > 0 ? (
            loans.map((loan) => (
              <tr key={loan.id}>
                <td>{loan.loanType}</td>
                <td>₹ {loan.principal}</td>
                <td>₹ {loan.outstandingBalance}</td>
                <td>{loan.status}</td>
                <td>
                  <Link
                    to={`/loan/${loan.id}`}
                    className="txn-btn transfer-btn"
                    style={{
                      padding: "6px 10px",
                      textDecoration: "none",
                      display: "inline-block",
                      borderRadius: "8px"
                    }}
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center text-gray-500">
                No loans found
              </td>
            </tr>
          )}
        </tbody>
      </table>

    </div>
  );
}
