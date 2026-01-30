import React from "react";

const ComponentOne = () => <p>Component One</p>;
const ComponentTwo = () => <p>Component Two</p>;

const Task28_TwoComponents = () => {
  return (
    <div>
      <h2>Task 28: Render Two Components</h2>

      <ComponentOne />
      <ComponentTwo />
    </div>
  );
};

export default Task28_TwoComponents;
