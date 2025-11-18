import React, { useState } from "react";
import { applyLoan } from "../services/api";
import "../App.css";

export default function LoanApply() {
  const storedAcc = localStorage.getItem("selectedAccount") || "";
  const [accountNumber, setAccountNumber] = useState(storedAcc);
  const [loanType, setLoanType] = useState("PERSONAL");
  const [principal, setPrincipal] = useState("");
  const [termMonths, setTermMonths] = useState("");
  const [rate, setRate] = useState("");
  const [msg, setMsg] = useState("");

  async function handleApply(e) {
    e.preventDefault();
    try {
      const res = await applyLoan({
        accountNumber,
        loanType,
        principal: parseFloat(principal),
        termMonths: parseInt(termMonths),
        annualInterestRate: rate ? parseFloat(rate) : undefined,
      });

      setMsg("Loan applied successfully! Loan ID: " + res.data.id);
      setPrincipal("");
      setTermMonths("");
      setRate("");
    } catch (err) {
      setMsg(err.response?.data || "Loan application failed.");
    }
  }

  return (
    <div className="loan-page-container">

      {/* Page Title */}
      <h2 className="page-title">Apply for Loan</h2>

      {/* Main Card */}
      <div className="loan-card">

        <label className="txn-label">Account Number</label>
        <input
          className="txn-input"
          value={accountNumber}
          onChange={(e) => setAccountNumber(e.target.value)}
          placeholder="Enter account number"
        />

        <label className="txn-label">Loan Type</label>
        <select
          className="txn-input"
          value={loanType}
          onChange={(e) => setLoanType(e.target.value)}
        >
          <option value="PERSONAL">Personal</option>
          <option value="HOME">Home</option>
          <option value="CAR">Car</option>
          <option value="EDUCATION">Education</option>
        </select>

        <label className="txn-label">Principal Amount (₹)</label>
        <input
          className="txn-input"
          type="number"
          value={principal}
          onChange={(e) => setPrincipal(e.target.value)}
          placeholder="Enter principal amount"
        />

        <label className="txn-label">Tenure (Months)</label>
<select
  className="txn-input"
  value={termMonths}
  onChange={(e) => setTermMonths(e.target.value)}
>
  <option value="">Select tenure</option>
  <option value="6">06 Months</option>
  <option value="12">12 Months</option>
  <option value="18">18 Months</option>
  <option value="24">24 Months</option>
  <option value="36">36 Months</option>
  <option value="48">48 Months</option>
</select>


        <label className="txn-label">Interest Rate (%)</label>
        <input
          className="txn-input"
          type="number"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
          placeholder="e.g. 10"
        />

        <button className="txn-btn deposit-btn" onClick={handleApply}>
          Apply Loan
        </button>

        {msg && <p className="txn-msg">{msg}</p>}
      </div>
    </div>
  );
}

