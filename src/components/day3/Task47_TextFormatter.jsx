import React, { useState } from "react";

function Task47_TextFormatter() {
  const [text, setText] = useState("");

  return (
    <div style={{ padding: "20px" }}>
      <h2>47. Text Formatter</h2>
      <textarea 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        rows="4" 
        cols="50" 
        placeholder="Type something..."
      />
      <div style={{ marginTop: "10px" }}>
        <button onClick={() => setText(text.toUpperCase())}>UPPERCASE</button>
        <button onClick={() => setText(text.toLowerCase())} style={{ marginLeft: "5px" }}>lowercase</button>
        <button onClick={() => setText("")} style={{ marginLeft: "5px" }}>Clear</button>
      </div>
      <p style={{ marginTop: "10px" }}>Preview: {text}</p>
    </div>
  );
}

export default Task47_TextFormatter;
