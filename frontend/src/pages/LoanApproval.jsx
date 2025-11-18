import React, { useState } from "react";
import { approveLoan, getLoansByAccount } from "../services/api";

export default function LoanApproval() {
  const [accountNumber, setAccountNumber] = useState("");
  const [loans, setLoans] = useState([]);

  async function load() {
    const res = await getLoansByAccount(accountNumber);
    setLoans(res.data);
  }

  async function approve(id, approved) {
    await approveLoan(id, { approved, approvedBy: "admin" });
    load();
  }

  return (
    <div>
      <h2>Loan Approval</h2>

      <input placeholder="Account Number" onChange={e => setAccountNumber(e.target.value)} />
      <button onClick={load}>Load</button>

      {loans.map(l => (
        <div key={l.id}>
          {l.loanType} – {l.principal} – {l.status}
          <button onClick={() => approve(l.id, true)}>Approve</button>
          <button onClick={() => approve(l.id, false)}>Reject</button>
        </div>
      ))}
    </div>
  );
}
