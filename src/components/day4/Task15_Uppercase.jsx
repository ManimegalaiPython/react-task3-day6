import React, { useState } from "react";

export default function Task15_Uppercase() {
  const [text, setText] = useState("");

  return (
    <div>
      <h2>Task 15: Convert Input Text to Uppercase</h2>
      <input 
        type="text" 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="Enter text"
      />
      <p>Uppercase: {text.toUpperCase()}</p>
    </div>
  );
}
