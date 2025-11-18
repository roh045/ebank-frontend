import React, { useState } from "react";

export default function CreateCardPage() {
  const [type, setType] = useState("DEBIT");
  const [pin, setPin] = useState("");
  const [creditLimit, setCreditLimit] = useState("");

  const accountNumber = localStorage.getItem("selectedAccountNumber");

  const createCard = async () => {
    if (!accountNumber) {
      alert("Select an account first.");
      return;
    }

    const body =
      type === "DEBIT"
        ? { accountNumber, pin }
        : { accountNumber, pin, creditLimit };

    const url =
      type === "DEBIT"
        ? "http://localhost:8080/api/cards/debit/create"
        : "http://localhost:8080/api/cards/credit/create";

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const text = await res.text();
    alert("Card created: " + text);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Create New Card</h1>

      <label>Card Type</label>
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        style={{ display: "block", marginBottom: "10px" }}
      >
        <option value="DEBIT">Debit Card</option>
        <option value="CREDIT">Credit Card</option>
      </select>

      <label>PIN</label>
      <input
        type="password"
        value={pin}
        onChange={(e) => setPin(e.target.value)}
        style={{ display: "block", marginBottom: "10px" }}
      />

      {type === "CREDIT" && (
        <>
          <label>Credit Limit</label>
          <input
            type="number"
            value={creditLimit}
            onChange={(e) => setCreditLimit(e.target.value)}
            style={{ display: "block", marginBottom: "10px" }}
          />
        </>
      )}

      <button onClick={createCard}>Create Card</button>
    </div>
  );
}
