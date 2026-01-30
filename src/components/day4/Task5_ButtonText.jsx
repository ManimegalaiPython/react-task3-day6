import React, { useState } from "react";

export default function Task5_ButtonText() {
  const [text, setText] = useState("Initial Text");
  return (
    <div>
      <h2>Task 5: Button and Show Text</h2>
      <button onClick={() => setText("Button Clicked!")}>Click Me</button>
      <p>{text}</p>
    </div>
  );
}
