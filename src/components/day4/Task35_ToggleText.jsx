import React, { useState } from "react";

const Task35_ToggleText = () => {
  const [text, setText] = useState("Hello");

  const toggleText = () => {
    setText(text === "Hello" ? "Goodbye" : "Hello");
  };

  return (
    <div>
      <h2>Task35-Task Name: Toggle Text Button (Task35)</h2>  {/* Display task name */}
      <h2>{text}</h2>
      <button onClick={toggleText}>Toggle Text</button>
    </div>
  );
};

export default Task35_ToggleText;
