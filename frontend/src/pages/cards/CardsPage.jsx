import React, { useEffect, useState } from "react";

const CardsPage = () => {
  const [cards, setCards] = useState([]);

  const accountNumber = localStorage.getItem("selectedAccountNumber");

  const fetchCards = async () => {
    if (!accountNumber) {
      console.warn("No account selected.");
      return;
    }

    const res = await fetch(
      `http://localhost:8080/api/cards/account/${accountNumber}`
    );

    const text = await res.text();

    try {
      const data = JSON.parse(text);
      setCards(data);
    } catch (err) {
      console.error("Non-JSON response:", text);
    }
  };

  useEffect(() => {
    fetchCards();
  }, []);

  // If no account is selected, show  message
  if (!accountNumber) {
    return (
      <div style={{ padding: "20px" }}>
        <h1>Your Cards</h1>
        <p style={{ marginTop: "20px", color: "red", fontSize: "16px" }}>
          No account selected.  
          Please go to <b>Accounts</b> and select an account first.
        </p>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Your Cards</h1>

      <a href="/cards/create">
        <button style={{ marginTop: "10px" }}>Apply for Card</button>
      </a>

      <div style={{ marginTop: "20px" }}>
        {cards.length === 0 && <p>No cards found.</p>}

        {cards.map((c) => (
          <div
            key={c.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "8px",
            }}
          >
            <h3>{c.cardType} Card</h3>
            <p><b>Card Number:</b> {c.cardNumber}</p>
            <p><b>Expiry:</b> {c.expiry}</p>

            {c.cardType === "CREDIT" && (
              <>
                <p><b>Credit Limit:</b> {c.creditLimit}</p>
                <p><b>Available:</b> {c.availableLimit}</p>
              </>
            )}

            <a href={`/card/${c.id}`}>
              <button style={{ marginTop: "10px" }}>View Details</button>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardsPage;
