import React, { useState } from "react";

const Task19_DisableAddButton = () => {
  const [input, setInput] = useState("");
  const [items, setItems] = useState([]);

  return (
    <div>
      <h2>Task 19: Disable Add Button</h2>
      <input value={input} onChange={e => setInput(e.target.value)} placeholder="Enter item" />
      <button onClick={() => { setItems([...items, input]); setInput(""); }} disabled={!input}>
        Add
      </button>
      <ul>{items.map((item, i) => <li key={i}>{item}</li>)}</ul>
    </div>
  );
};

export default Task19_DisableAddButton;
