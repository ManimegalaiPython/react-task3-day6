import React from "react";

// This is a reusable card component
const Task48_Card = ({ title, description }) => {
  return (
    <div
      style={{
        border: "1px solid #333",
        padding: "10px",
        margin: "10px",
        borderRadius: "5px",
        width: "200px",
      }}
    >
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default Task48_Card;
