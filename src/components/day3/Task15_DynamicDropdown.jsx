import React, { useState } from "react";

function Task15_DynamicDropdown() {
  const options = {
    Fruits: ["Apple", "Banana", "Mango"],
    Vegetables: ["Carrot", "Potato", "Spinach"],
  };
  const [category, setCategory] = useState("Fruits");
  const [item, setItem] = useState(options[category][0]);

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
    setItem(options[e.target.value][0]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>15. Dynamic Dropdown</h2>
      <select value={category} onChange={handleCategoryChange}>
        {Object.keys(options).map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
      <select value={item} onChange={(e) => setItem(e.target.value)} style={{ marginLeft: "10px" }}>
        {options[category].map((i) => (
          <option key={i} value={i}>{i}</option>
        ))}
      </select>
      <p>Selected: {category} - {item}</p>
    </div>
  );
}

export default Task15_DynamicDropdown;
