import React from "react";

const Task25_ReusableButton = ({ children, onClick }) => {
  return (
    <div>
      <h3>Task 25: Reusable Button</h3>
      <button
        onClick={onClick}
        style={{
          padding: "8px 16px",
          cursor: "pointer",
          marginTop: "10px"
        }}
      >
        {children}
      </button>
    </div>
  );
};

export default Task25_ReusableButton;
