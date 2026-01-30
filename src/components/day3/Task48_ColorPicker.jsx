import React, { useState } from "react";

function Task48_ColorPicker() {
  const [color, setColor] = useState("#ff0000");

  return (
    <div style={{ padding: "20px" }}>
      <h2>48. Color Picker</h2>
      <input type="color" value={color} onChange={(e) => setColor(e.target.value)} />
      <div style={{ marginTop: "10px", width: "100px", height: "100px", backgroundColor: color, border: "1px solid #000" }}></div>
      <p>Selected Color: {color}</p>
    </div>
  );
}

export default Task48_ColorPicker;
