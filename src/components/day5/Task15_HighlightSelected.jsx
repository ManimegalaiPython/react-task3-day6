import React, { useState } from "react";

const Task15_HighlightSelected = () => {
  const items = ["Item 1", "Item 2", "Item 3"];
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <h2>Task 15: Highlight Selected</h2>
      {items.map((item, index) => (
        <p
          key={index}
          onClick={() => setSelected(index)}
          style={{ background: selected === index ? "yellow" : "transparent", cursor: "pointer" }}
        >
          {item}
        </p>
      ))}
    </div>
  );
};

export default Task15_HighlightSelected;
