import React, { useState } from "react";

const Task6_InputLength = () => {
  const [text, setText] = useState("");

  return (
    <div>
      <h2>Task 6: Show Input Length While Typing</h2>
      <input 
        type="text" 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="Type something..." 
      />
      <p>Input length: {text.length}</p>
    </div>
  );
};

export default Task6_InputLength;
