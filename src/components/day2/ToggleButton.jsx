import { useState } from "react";

function ToggleButton() {
  const [status, setStatus] = useState("OFF");

  return (
    <>
      <h2>Task 5: Toggle Button</h2>

      <h3>Status: {status}</h3>
      <button onClick={() => setStatus(status === "OFF" ? "ON" : "OFF")}>
        Toggle
      </button>
    </>
  );
}

export default ToggleButton;
