import React, { useState } from "react";

const Task39_ChangeHeading = () => {
  const [heading, setHeading] = useState("Welcome");

  return (
    <div>
      <h2>Task 39: Change Heading</h2>

      <h2>{heading}</h2>
      <button onClick={() => setHeading("Hello World")}>Change Heading</button>
    </div>
  );
};

export default Task39_ChangeHeading;
