import React from "react";

/*
  Task 30: Reusable Button Component with Variants
  - Reuse the same button component
  - Support different variants (primary, secondary, danger)
  - Accept button text and click handler using props
*/

function Task30_ReusableButton({ text, variant = "primary", onClick }) {

  // Variant styles
  const variantStyles = {
    primary: {
      backgroundColor: "#007bff",
    },
    secondary: {
      backgroundColor: "#6c757d",
    },
    danger: {
      backgroundColor: "#dc3545",
    },
  };

  return (
    <div style={{ marginBottom: "10px" }}>
      <h3>Task 30: Reusable Button Component with Variants</h3>

      <button
        onClick={onClick}
        style={{
          ...variantStyles[variant],
          color: "#fff",
          border: "none",
          padding: "8px 15px",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        {text}
      </button>
    </div>
  );
}

export default Task30_ReusableButton;
