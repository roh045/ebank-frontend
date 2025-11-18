import React, { useState } from "react";
import { createAccount } from "../services/api";

export default function CreateAccount() {
  const [userId, setUserId] = useState("");
  const [accountType, setAccountType] = useState("");
  const [balance, setBalance] = useState("");
  const [message, setMessage] = useState("");

  const box = {
    border: "1px solid #ccc",
    padding: "25px",
    borderRadius: "12px",
    background: "#fff",
    marginTop: "20px",
    width: "100%",
    maxWidth: "500px",
    marginLeft: "auto",
    marginRight: "auto"
  };

  const label = {
    marginBottom: "6px",
    fontWeight: "bold",
    display: "block"
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    border: "1px solid #888",
    borderRadius: "6px",
    fontSize: "15px",
    marginBottom: "18px",
    boxSizing: "border-box"
  };

  const button = {
    width: "100%",
    padding: "12px",
    borderRadius: "6px",
    border: "none",
    background: "#4f46e5",
    color: "white",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "5px"
  };

  async function handleCreateAccount() {
    try {
      const res = await createAccount({
        userId: parseInt(userId),
        accountType,
        balance: parseFloat(balance)
      });
      setMessage(res.data);
    } catch (err) {
      setMessage(err.response?.data || "Error creating account");
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <div style={box}>
        <h2 style={{ marginBottom: "20px" }}>Create Account</h2>

        <label style={label}>User ID</label>
        <input
          style={inputStyle}
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          placeholder="Enter User ID"
        />

        <label style={label}>Account Type</label>
        <select
          style={inputStyle}
          value={accountType}
          onChange={(e) => setAccountType(e.target.value)}
        >
          <option value="">Select Account Type</option>
          <option value="SAVINGS">Savings Account</option>
          <option value="CURRENT">Current Account</option>
        </select>

        <label style={label}>Initial Balance</label>
        <select
          style={inputStyle}
          value={balance}
          onChange={(e) => setBalance(e.target.value)}
        >
          <option value="">Select Initial Amount</option>
          <option value="2000">₹ 2,000</option>
          <option value="5000">₹ 5,000</option>
          <option value="10000">₹ 10,000</option>
        </select>

        <button style={button} onClick={handleCreateAccount}>
          Create Account
        </button>
      </div>

      {message && (
        <p
          style={{
            marginTop: "20px",
            textAlign: "center",
            color: "#2563eb",
            fontWeight: "bold"
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
}
