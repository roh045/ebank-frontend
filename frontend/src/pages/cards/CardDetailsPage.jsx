import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function CardDetailsPage() {
  const { id } = useParams();
  const [card, setCard] = useState(null);
  const [txns, setTxns] = useState([]);

  const loadCard = async () => {
    const res = await fetch(`http://localhost:8080/api/cards/${id}`);
    const data = await res.json();
    setCard(data);
  };

  const loadTransactions = async () => {
    const res = await fetch(
      `http://localhost:8080/api/cards/${id}/transactions`
    );
    const data = await res.json();
    setTxns(data);
  };

  useEffect(() => {
    loadCard();
    loadTransactions();
  }, []);

  if (!card) return <div>Loading...</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Card Details</h1>

      <p>
        <b>Type:</b> {card.cardType}
      </p>
      <p>
        <b>Number:</b> {card.cardNumber}
      </p>
      <p>
        <b>Expiry:</b> {card.expiry}
      </p>

      {card.cardType === "CREDIT" && (
        <>
          <p>
            <b>Credit Limit:</b> {card.creditLimit}
          </p>
          <p>
            <b>Available Limit:</b> {card.availableLimit}
          </p>
        </>
      )}

      <h2 style={{ marginTop: "20px" }}>Transactions</h2>
      {txns.length === 0 && <p>No transactions.</p>}

      {txns.map((t) => (
        <div
          key={t.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <p>
            <b>Type:</b> {t.type}
          </p>
          <p>
            <b>Amount:</b> {t.amount}
          </p>
          <p>
            <b>Date:</b> {t.createdAt}
          </p>
          <p>
            <b>Description:</b> {t.description}
          </p>
        </div>
      ))}
    </div>
  );
}
