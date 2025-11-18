import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getLoanById, repayLoan } from "../services/api";

export default function LoanDetails() {
  const { loanId } = useParams();
  const [loan, setLoan] = useState(null);
  const [amount, setAmount] = useState("");

  useEffect(() => {
    async function load() {
      const res = await getLoanById(loanId);
      setLoan(res.data);
    }
    load();
  }, [loanId]);

  async function repay() {
    await repayLoan(loanId, { amount: parseFloat(amount) });
    const res = await getLoanById(loanId);
    setLoan(res.data);
  }

  if (!loan) return <p>Loading...</p>;

  return (
    <div>
      <h2>Loan Details</h2>
      <p>Type: {loan.loanType}</p>
      <p>Principal: {loan.principal}</p>
      <p>Outstanding: {loan.outstandingBalance}</p>

      <input placeholder="Repay Amount" onChange={e => setAmount(e.target.value)} />
      <button onClick={repay}>Repay</button>
    </div>
  );
}
