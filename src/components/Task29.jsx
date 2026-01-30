import React from "react";

const Task29_CardWithData = ({ title, description, price }) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "16px",
        width: "320px",
        borderRadius: "8px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
      }}
    >
      <h3>Task 29: Card With Data</h3>

      <h4>{title}</h4>
      <p>{description}</p>
      <p>
        <strong>Price:</strong> ₹{price}
      </p>
    </div>
  );
};

export default Task29_CardWithData;
