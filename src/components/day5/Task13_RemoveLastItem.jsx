import React, { useState } from "react";

const Task13_RemoveLastItem = () => {
  const [items, setItems] = useState(["Item 1", "Item 2", "Item 3"]);

  const removeLast = () => {
    setItems(items.slice(0, -1));
  };

  return (
    <div>
      <h2>Task 13: Remove Last Item from List</h2>
      <button onClick={removeLast}>Remove Last Item</button>
      <ul>
        {items.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
    </div>
  );
};

export default Task13_RemoveLastItem;
