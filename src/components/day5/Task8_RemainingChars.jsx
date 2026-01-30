import React, { useState } from "react";

const Task8_RemainingChars = () => {
  const [text, setText] = useState("");
  const maxLength = 20;

  return (
    <div>
      <h2>Task 8: Show Remaining Characters Count</h2>
      <input 
        type="text" 
        value={text} 
        onChange={(e) => setText(e.target.value.slice(0, maxLength))} 
        placeholder="Type here..." 
      />
      <p>Remaining characters: {maxLength - text.length}</p>
    </div>
  );
};

export default Task8_RemainingChars;
