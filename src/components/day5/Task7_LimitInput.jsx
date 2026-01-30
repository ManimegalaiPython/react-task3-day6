import React, { useState } from "react";

const Task7_LimitInput = () => {
  const [text, setText] = useState("");

  return (
    <div>
      <h2>Task 7: Limit Input Characters to 20</h2>
      <input 
        type="text" 
        value={text} 
        onChange={(e) => setText(e.target.value.slice(0, 20))} 
        placeholder="Max 20 characters" 
      />
      <p>Typed: {text}</p>
    </div>
  );
};

export default Task7_LimitInput;
