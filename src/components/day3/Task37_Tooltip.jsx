import React, { useState } from "react";

function Task37_Tooltip() {
  const [show, setShow] = useState(false);

  return (
    <div style={{ padding: "20px" }}>
      <h2>37. Tooltip</h2>
      <div 
        onMouseEnter={() => setShow(true)} 
        onMouseLeave={() => setShow(false)} 
        style={{ display: "inline-block", position: "relative", padding: "5px", border: "1px solid #ccc", cursor: "pointer" }}
      >
        Hover me
        {show && (
          <div style={{
            position: "absolute",
            top: "30px",
            left: "0",
            background: "#333",
            color: "#fff",
            padding: "5px",
            borderRadius: "4px"
          }}>
            Tooltip text
          </div>
        )}
      </div>
    </div>
  );
}

export default Task37_Tooltip;
