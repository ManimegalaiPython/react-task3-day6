import React, { useState } from "react";

const Task44_CheckboxList = () => {
  const items = ["Apple", "Banana", "Orange"];
  const [checkedItems, setCheckedItems] = useState([]);

  const handleChange = (item) => {
    setCheckedItems(prev =>
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  return (
    <div>
      <h2>Task 44: Checkbox List</h2>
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
    </div>
  );
};

export default Task44_CheckboxList;
