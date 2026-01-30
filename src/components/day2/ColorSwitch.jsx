import { useState } from "react";

function ColorSwitcher() {
  const [color, setColor] = useState("black");

  return (
    <>
      <h2>Task 7: Color Switcher</h2>

      <button onClick={() => setColor("red")}>Red</button>{" "}
      <button onClick={() => setColor("green")}>Green</button>{" "}
      <button onClick={() => setColor("blue")}>Blue</button>

      <p style={{ color }}>This text changes color</p>
    </>
  );
}

export default ColorSwitcher;
