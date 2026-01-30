import React, { useState } from "react";

export default function Task6_ChangeText() {
  const [text, setText] = useState("Initial Text");
  return (
    <div>
      <h2>Task 6: Change Text on Button Click</h2>
      <button onClick={() => setText("Text Changed!")}>Change Text</button>
      <p>{text}</p>
    </div>
  );
}
