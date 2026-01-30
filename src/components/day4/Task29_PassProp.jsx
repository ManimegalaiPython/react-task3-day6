import React from "react";
import Task30_DisplayProp from "./Task30_DisplayProp";

const Task29_PassProp = () => {
  const message = "Hello from Parent!";

  return (
    <div>
      <h2>Task 29: Pass Props to Component</h2>

      <Task30_DisplayProp text={message} />
    </div>
  );
};

export default Task29_PassProp;
