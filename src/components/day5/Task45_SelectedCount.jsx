import React, { useState } from "react";

const Task45_SelectedCount = () => {
  const items = ["Apple", "Banana", "Orange"];
  const [checkedItems, setCheckedItems] = useState([]);

  const handleChange = (item) => {
    setCheckedItems(prev =>
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  return (
    <div>
      <h2>Task 45: Count Selected Checkboxes</h2>
      {items.map((item, i) => (
        <div key={i}>
          <input
            type="checkbox"
            checked={checkedItems.includes(item)}
            onChange={() => handleChange(item)}
          />
          <label>{item}</label>
        </div>
      ))}
      <p>Selected Count: {checkedItems.length}</p>
    </div>
  );
};

export default Task45_SelectedCount;
