import React, { useState } from "react";

const Task50_InputListFilter = () => {
  const [text, setText] = useState("");
  const [items, setItems] = useState(["Apple", "Banana", "Orange"]);

  const filteredItems = items.filter(item =>
    item.toLowerCase().includes(text.toLowerCase())
  );

  const addItem = () => {
    if (text) {
      setItems([...items, text]);
      setText("");
    }
  };

  return (
    <div>
      <h2>Task 50: Input + List + Filter</h2>
      <input
        type="text"
        placeholder="Add/filter item"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={addItem}>Add</button>
      <ul>
        {filteredItems.length > 0 ? filteredItems.map((item, i) => (
          <li key={i}>{item}</li>
        )) : <li>No items found</li>}
      </ul>
    </div>
  );
};

export default Task50_InputListFilter;
