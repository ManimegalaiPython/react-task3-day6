import React, { useState } from "react";

export default function Task16_Lowercase() {
  const [text, setText] = useState("");

  return (
    <div>
      <h2>Task 16: Convert Input Text to Lowercase</h2>
      <input 
        type="text" 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="Enter text"
      />
      <p>Lowercase: {text.toLowerCase()}</p>
    </div>
  );
}
