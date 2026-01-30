import React, { useState } from "react";

export default function Task14_ClearInput() {
  const [input, setInput] = useState("");

  return (
    <div>
      <h2>Task 14: Clear Input Value</h2>
      <input 
        type="text" 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        placeholder="Enter text"
      />
      <button onClick={() => setInput("")}>Clear Input</button>
      <p>Entered Value: {input}</p>
    </div>
  );
}
