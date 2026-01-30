import React, { useEffect } from "react";

const Task37_ConsoleLogOnLoad = () => {
  useEffect(() => {
    console.log("Component Loaded");
  }, []);

  return (
    <div>
      <h2>Task 37: Console Log on Component Load</h2>
      <p>Check console when component loads.</p>
    </div>
  );
};

export default Task37_ConsoleLogOnLoad;
