import React from "react";

// Reusable Message component
const Message = ({ text }) => {
  return (
    <p style={{ fontSize: "16px", margin: "5px 0", color: "#333" }}>
      {text}
    </p>
  );
};

// Task- 48 component that reuses the Message component
const Task48_ReuseComponent = () => {
  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
      <h2>Task 48: Reuse Component</h2>
      <Message text="Hello" />
      <Message text="Welcome" />
      <Message text="Goodbye" />
    </div>
  );
};

export default Task48_ReuseComponent;
