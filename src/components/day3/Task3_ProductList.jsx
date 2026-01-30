import React, { useState } from "react";

function Task3_ProductList() {
  const products = ["Apple", "Banana", "Orange", "Mango"];
  const [search, setSearch] = useState("");

  const filtered = products.filter((p) => p.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ padding: "20px" }}>
      <h2>3. Product List</h2>
      <input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
      <ul>
        {filtered.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
    </div>
  );
}

export default Task3_ProductList;
