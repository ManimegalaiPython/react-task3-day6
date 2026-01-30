import React, { useState } from "react";

export default function Task12_InputField() {
  const [input, setInput] = useState("");

  return (
    <div>
      <h2>Task 12: Display an Input Field</h2>
      <input 
        type="text" 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        placeholder="Enter text" 
        style={{ padding: "6px", fontSize: "16px", marginTop: "10px" }}
      />
      {input && <p style={{ marginTop: "10px" }}>You typed: {input}</p>}
    </div>
  );
}
