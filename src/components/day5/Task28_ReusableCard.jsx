import React from "react";

const Task28_ReusableCard = ({ title, content }) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "16px",
        width: "300px",
        borderRadius: "8px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
      }}
    >
      <h3>Task 28: Reusable Card</h3>
      <h4>{title}</h4>
      <p>{content}</p>
    </div>
  );
};

export default Task28_ReusableCard;
