import React, { useState } from "react";

const Task46_ShowSubmitButton = () => {
  const items = ["Apple", "Banana", "Orange"];
  const [checkedItems, setCheckedItems] = useState([]);

  const handleChange = (item) => {
    setCheckedItems(prev =>
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  return (
    <div>
      <h2>Task 46: Show Submit Only If Checkbox Selected</h2>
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
      {checkedItems.length > 0 && <button>Submit</button>}
    </div>
  );
};

export default Task46_ShowSubmitButton;
