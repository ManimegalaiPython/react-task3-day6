import React from "react";
import Task25_ReusableButton from "./Task25_ReusableButton";

const Task27_ButtonWithHandler = () => {
  const handleClick = () => alert("Button clicked!");

  return (
    <div>
      <h2>Task 27: Button With Click Handler</h2>
      <Task25_ReusableButton onClick={handleClick}>Click Here</Task25_ReusableButton>
    </div>
  );
};

export default Task27_ButtonWithHandler;
