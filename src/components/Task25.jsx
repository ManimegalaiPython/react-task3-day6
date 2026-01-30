import React from "react";

const Task25_ReusableButton = ({ label, onClick }) => {
  return (
    <div>
      <h3>Task 25: Reusable Button</h3>

      <button
        onClick={onClick}
        style={{
          padding: "10px 18px",
          backgroundColor: "#4caf50",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          marginTop: "10px"
        }}
      >
        {label}
      </button>
    </div>
  );
};

export default Task25_ReusableButton;
