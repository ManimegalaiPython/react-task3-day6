import React, { useState } from "react";

function Task22_CharCounter() {
  const [text, setText] = useState("");
  const max = 20;

  return (
    <div style={{ padding: "20px" }}>
      <h2>22. Character Counter</h2>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows="4"
        cols="30"
      ></textarea>
      <p style={{ color: text.length > max ? "red" : "black" }}>
        {text.length}/{max} characters
      </p>
    </div>
  );
}

export default Task22_CharCounter;
