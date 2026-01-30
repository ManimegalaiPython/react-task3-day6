import React, { useState } from "react";

const Task16_ToggleSelection = () => {
  const items = ["Item 1", "Item 2", "Item 3"];
  const [selected, setSelected] = useState([]);

  const toggleSelect = (index) => {
    if (selected.includes(index)) {
      setSelected(selected.filter(i => i !== index));
    } else {
      setSelected([...selected, index]);
    }
  };

  return (
    <div>
      <h2>Task 16: Toggle Selection</h2>
      {items.map((item, index) => (
        <p
          key={index}
          onClick={() => toggleSelect(index)}
          style={{ background: selected.includes(index) ? "lightgreen" : "transparent", cursor: "pointer" }}
        >
          {item}
        </p>
      ))}
    </div>
  );
};

export default Task16_ToggleSelection;
