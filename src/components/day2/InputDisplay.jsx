import { useState } from "react";

function InputDisplay() {
  const [text, setText] = useState("");

  return (
    <>
      <h2>Task 6: Input Display</h2>
      <input
        type="text"
        placeholder="Type something..."
        onChange={(e) => setText(e.target.value)}
      />
      <p>You typed: {text}</p>
    </>
  );
}

export default InputDisplay;
