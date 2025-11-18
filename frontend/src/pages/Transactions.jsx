import React, { useState } from "react";
import { deposit, withdraw, transfer } from "../services/api";

export default function Transactions() {
  // States
  const [depAcc, setDepAcc] = useState("");
  const [depAmt, setDepAmt] = useState("");

  const [withAcc, setWithAcc] = useState("");
  const [withAmt, setWithAmt] = useState("");

  const [sendAcc, setSendAcc] = useState("");
  const [transAmt, setTransAmt] = useState("");
  const [recvAcc, setRecvAcc] = useState("");

  const [message, setMessage] = useState("");

  // API calls
  async function handleDeposit() {
    try {
      const res = await deposit({
        accountNumber: depAcc,
        amount: parseFloat(depAmt),
      });
      setMessage(res.data);
    } catch (e) {
      setMessage(e.response?.data || "Deposit failed");
    }
  }

  async function handleWithdraw() {
    try {
      const res = await withdraw({
        accountNumber: withAcc,
        amount: parseFloat(withAmt),
      });
      setMessage(res.data);
    } catch (e) {
      setMessage(e.response?.data || "Withdraw failed");
    }
  }

  async function handleTransfer() {
    try {
      const res = await transfer({
        accountNumber: sendAcc,
        receiverAccountNumber: recvAcc,
        amount: parseFloat(transAmt),
      });
      setMessage(res.data);
    } catch (e) {
      setMessage(e.response?.data || "Transfer failed");
    }
  }

  return (
  <div className="txn-container">

    <h2 className="page-title">Transactions</h2>

    {/* ====== ROW: Deposit + Withdraw ====== */}
    <div className="txn-row">

      {/* Deposit */}
      <div className="txn-card-box half-box">
        <h3 className="txn-card-title">Deposit</h3>

        <label className="txn-label">Account Number</label>
        <input
          className="txn-input"
          value={depAcc}
          onChange={(e) => setDepAcc(e.target.value)}
          placeholder="Enter Account Number"
        />

        <label className="txn-label">Amount</label>
        <input
          className="txn-input"
          value={depAmt}
          onChange={(e) => setDepAmt(e.target.value)}
          placeholder="Enter Amount"
        />

        <button className="txn-btn deposit-btn" onClick={handleDeposit}>
          Deposit
        </button>
      </div>

      {/* Withdraw */}
      <div className="txn-card-box half-box">
        <h3 className="txn-card-title">Withdraw</h3>

        <label className="txn-label">Account Number</label>
        <input
          className="txn-input"
          value={withAcc}
          onChange={(e) => setWithAcc(e.target.value)}
          placeholder="Enter Account Number"
        />

        <label className="txn-label">Amount</label>
        <input
          className="txn-input"
          value={withAmt}
          onChange={(e) => setWithAmt(e.target.value)}
          placeholder="Enter Amount"
        />

        <button className="txn-btn withdraw-btn" onClick={handleWithdraw}>
          Withdraw
        </button>
      </div>

    </div>

    {/* ====== TRANSFER BOX (Full Width) ====== */}
    <div className="txn-card-box">
      <h3 className="txn-card-title">Transfer</h3>

      <label className="txn-label">Sender Account Number</label>
      <input
        className="txn-input"
        value={sendAcc}
        onChange={(e) => setSendAcc(e.target.value)}
        placeholder="Enter Sender Account Number"
      />

      <label className="txn-label">Amount</label>
      <input
        className="txn-input"
        value={transAmt}
        onChange={(e) => setTransAmt(e.target.value)}
        placeholder="Enter Amount"
      />

      <label className="txn-label">Receiver Account Number</label>
      <input
        className="txn-input"
        value={recvAcc}
        onChange={(e) => setRecvAcc(e.target.value)}
        placeholder="Enter Receiver Account Number"
      />

      <button className="txn-btn transfer-btn" onClick={handleTransfer}>
        Transfer
      </button>
    </div>

    {message && <p className="txn-msg">{message}</p>}
  </div>
);
}