import React, { useState, useEffect } from "react";

const Task38_ConsoleLogOnStateChange = () => {
  const [text, setText] = useState("");

  useEffect(() => {
    if(text) console.log("State Changed:", text);
  }, [text]);

  return (
    <div>
      <h2>Task 38: Console Log on State Change</h2>
      <input
        type="text"
        placeholder="Type something"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </div>
  );
};

export default Task38_ConsoleLogOnStateChange;
