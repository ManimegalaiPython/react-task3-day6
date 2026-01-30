import React from "react";

// Child component receives props from parent
const Task30_Child = ({ name, age }) => {
  return (
    <div style={{ padding: "10px", border: "1px solid teal", margin: "5px" }}>
      <h3>Child Component</h3>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
    </div>
  );
};

export default Task30_Child;
