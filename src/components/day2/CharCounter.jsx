import React, { useState } from "react";

function CharCounter() {
  const [text, setText] = useState("");

  return (
    <div style={{ padding: "20px" }}>
      <h2>25. Character Counter</h2>
      <textarea
        rows="5"
        cols="40"
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p>Characters typed: {text.length}</p>
    </div>
  );
}

export default CharCounter;
