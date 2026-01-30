import React from "react";

// 'text' is received as a prop
const Task29_Message = ({ text }) => {
  return (
    <div style={{ padding: "10px", border: "1px solid purple", margin: "5px" }}>
      <h3>Message Component</h3>
      <p>{text}</p>
    </div>
  );
};

export default Task29_Message;
