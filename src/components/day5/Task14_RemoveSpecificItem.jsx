import React, { useState } from "react";

const Task14_RemoveSpecificItem = () => {
  const [items, setItems] = useState(["Apple", "Banana", "Cherry"]);

  const removeItem = (itemToRemove) => {
    setItems(items.filter(item => item !== itemToRemove));
  };

  return (
    <div>
      <h2>Task 14: Remove Specific Item Using Button</h2>
      <ul>
        {items.map((item, i) => (
          <li key={i}>
            {item} <button onClick={() => removeItem(item)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Task14_RemoveSpecificItem;
