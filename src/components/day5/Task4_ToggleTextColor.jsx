import React, { useState } from "react";

const Task4_ToggleTextColor = () => {
  const [isDark, setIsDark] = useState(false);

  const toggleColor = () => setIsDark(!isDark);

  return (
    <div>
      <h2>Task 4: Toggle Light/Dark Text Color</h2>
      <p style={{ color: isDark ? "black" : "gray" }}>
        This text changes color!
      </p>
      <button onClick={toggleColor}>Toggle Color</button>
    </div>
  );
};

export default Task4_ToggleTextColor;
