import React, { useState } from "react";

function DynamicDropdown() {
  const [selected, setSelected] = useState("");
  const options = ["Red", "Green", "Blue", "Yellow"];

  return (
    <div style={{ padding: "20px" }}>
      <h2>28. Dynamic Dropdown</h2>
      <select value={selected} onChange={(e) => setSelected(e.target.value)}>
        <option value="">Select a color</option>
        {options.map((opt, i) => (
          <option key={i} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      {selected && <p>Selected: {selected}</p>}
    </div>
  );
}

export default DynamicDropdown;
