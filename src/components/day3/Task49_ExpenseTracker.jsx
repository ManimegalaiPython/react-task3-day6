import React, { useState } from "react";

function Task49_ExpenseTracker() {
  const [expenses, setExpenses] = useState([]);
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");

  const addExpense = () => {
    if (!desc || !amount) return;
    setExpenses([...expenses, { desc, amount: parseFloat(amount) }]);
    setDesc("");
    setAmount("");
  };

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h2>49. Expense Tracker</h2>
      <input placeholder="Description" value={desc} onChange={(e) => setDesc(e.target.value)} />
      <input placeholder="Amount" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} style={{ marginLeft: "5px" }} />
      <button onClick={addExpense} style={{ marginLeft: "5px" }}>Add</button>
      <ul>
        {expenses.map((e, i) => <li key={i}>{e.desc}: ${e.amount.toFixed(2)}</li>)}
      </ul>
      <p>Total: ${total.toFixed(2)}</p>
    </div>
  );
}

export default Task49_ExpenseTracker;
