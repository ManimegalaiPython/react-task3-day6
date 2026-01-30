import React, { useState } from "react";

export default function Task13_ShowInput() {
  const [input, setInput] = useState("");
  return (
    <div>
      <h2>Task 13: Show Entered Input Value</h2>
      <input 
        type="text" 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        placeholder="Enter text"
      />
      <p>Entered Value: {input}</p>
    </div>
  );
}
