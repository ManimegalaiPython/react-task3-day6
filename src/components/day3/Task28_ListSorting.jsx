import React, { useState } from "react";

function Task28_ListSorting() {
  const [items, setItems] = useState(["Banana", "Apple", "Mango", "Orange"]);
  const [order, setOrder] = useState("asc");

  const sorted = [...items].sort((a, b) => order === "asc" ? a.localeCompare(b) : b.localeCompare(a));

  return (
    <div style={{ padding: "20px" }}>
      <h2>28. List Sorting</h2>
      <button onClick={() => setOrder(order === "asc" ? "desc" : "asc")}>
        Sort {order === "asc" ? "Z-A" : "A-Z"}
      </button>
      <ul>
        {sorted.map((i, idx) => <li key={idx}>{i}</li>)}
      </ul>
    </div>
  );
}

export default Task28_ListSorting;
