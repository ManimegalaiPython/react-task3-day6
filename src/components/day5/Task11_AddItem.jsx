import React, { useState } from "react";

const Task11_AddItem = () => {
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");

  const addItem = () => {
    if(input.trim() !== "") {
      setItems([...items, input.trim()]);
      setInput(""); // clear input after adding
    }
  };

  return (
    <div>
      <h2>Task 11: Add New Item to List Using Input and Button</h2>
      <input 
        type="text" 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        placeholder="Enter item"
      />
      <button onClick={addItem}>Add Item</button>
      <ul>
        {items.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
    </div>
  );
};

export default Task11_AddItem;
