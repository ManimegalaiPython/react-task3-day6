import React from "react";

const Task44_ClickMultipleButtons = () => {
  const handleClick = (btn) => {
    alert(`You clicked ${btn}`);
  };

  return (
    <div>
      <h2>Task-44.Add click event to multiple buttons.
</h2>
      <button onClick={() => handleClick("Button 1")}>Button 1</button>
      <button onClick={() => handleClick("Button 2")}>Button 2</button>
      <button onClick={() => handleClick("Button 3")}>Button 3</button>
    </div>
  );
};

export default Task44_ClickMultipleButtons;
