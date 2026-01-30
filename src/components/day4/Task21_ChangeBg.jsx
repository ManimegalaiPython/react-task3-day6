import React, { useState } from "react";

export default function Task21_ChangeBg() {
  const [bgColor, setBgColor] = useState("white");

  return (
    <div>
      <h2>Task 21: Change Background Color on Button Click</h2>
      <div style={{ width: "200px", height: "100px", backgroundColor: bgColor, marginBottom: "10px" }}>
        Background Box
      </div>
      <button onClick={() => setBgColor(bgColor === "white" ? "lightblue" : "white")}>Change Color</button>
    </div>
  );
}
