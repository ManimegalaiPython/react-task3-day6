import React, { useState } from "react";

function Task26_CurrencyConverter() {
  const rates = { USD: 1, EUR: 0.9, INR: 82 };
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");

  const converted = (amount / rates[from]) * rates[to];

  return (
    <div style={{ padding: "20px" }}>
      <h2>26. Currency Converter</h2>
      <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
      <select value={from} onChange={(e) => setFrom(e.target.value)}>
        {Object.keys(rates).map((c) => <option key={c}>{c}</option>)}
      </select>
      <select value={to} onChange={(e) => setTo(e.target.value)} style={{ marginLeft: "5px" }}>
        {Object.keys(rates).map((c) => <option key={c}>{c}</option>)}
      </select>
      <p>Converted: {converted.toFixed(2)} {to}</p>
    </div>
  );
}

export default Task26_CurrencyConverter;
