import React, { useState } from "react";

const Task12_ClearInputAfterAdd = () => {
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if(input.trim() !== "") {
      setItems([...items, input.trim()]);
      setInput(""); // clear input
    }
  };

  return (
    <div>
      <h2>Task 12: Clear Input After Adding Item</h2>
      <input 
        type="text" 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        placeholder="Enter item" 
      />
      <button onClick={handleAdd}>Add</button>
      <ul>
        {items.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
    </div>
  );
};

export default Task12_ClearInputAfterAdd;
