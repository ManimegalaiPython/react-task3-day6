import React, { useState } from "react";

function ProductSearch() {
  const [search, setSearch] = useState("");
  const products = ["Apple", "Banana", "Orange", "Mango", "Grapes"];

  const filtered = products.filter((product) =>
    product.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>24. Product Search Filter</h2>
      <input
        type="text"
        placeholder="Search product"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul>
        {filtered.map((product, i) => (
          <li key={i}>{product}</li>
        ))}
      </ul>
    </div>
  );
}

export default ProductSearch;
