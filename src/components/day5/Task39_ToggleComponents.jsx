import React, { useState } from "react";

const ComponentA = () => <p>This is Component A</p>;
const ComponentB = () => <p>This is Component B</p>;

const Task39_ToggleComponents = () => {
  const [showA, setShowA] = useState(true);

  return (
    <div>
      <h2>Task 39: Toggle Components</h2>
      <button onClick={() => setShowA(!showA)}>Toggle Component</button>
      {showA ? <ComponentA /> : <ComponentB />}
    </div>
  );
};

export default Task39_ToggleComponents;
