import React, { useState } from "react";

function Task31_SearchFilter() {
  const items = ["Apple", "Banana", "Orange", "Mango", "Grapes"];
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredItems = items.filter(item => 
    item.toLowerCase().includes(search.toLowerCase()) &&
    (filter === "All" || item.startsWith(filter))
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>31. Search + Filter Combo</h2>
      <input 
        type="text" 
        placeholder="Search..." 
        value={search} 
        onChange={(e) => setSearch(e.target.value)} 
      />
      <select value={filter} onChange={(e) => setFilter(e.target.value)} style={{ marginLeft: "10px" }}>
        <option>All</option>
        <option>A</option>
        <option>B</option>
        <option>M</option>
        <option>O</option>
        <option>G</option>
      </select>
      <ul>
        {filteredItems.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
    </div>
  );
}

export default Task31_SearchFilter;
