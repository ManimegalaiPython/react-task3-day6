import React, { useState } from "react";

const Task33_DropdownFilter = () => {
  const [filter, setFilter] = useState("All");
  const items = ["Apple", "Banana", "Orange", "Mango"];

  const filtered = items.filter(item => filter === "All" || item === filter);

  return (
    <div>
      <h2>Task 33: Dropdown Filter</h2>
      <select onChange={(e) => setFilter(e.target.value)} value={filter}>
        <option value="All">All</option>
        {items.map((item, i) => <option key={i} value={item}>{item}</option>)}
      </select>
      <ul>
        {filtered.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
    </div>
  );
};

export default Task33_DropdownFilter;
