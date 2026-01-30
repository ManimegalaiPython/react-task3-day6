import React, { useState } from "react";

export default function Task23_EnableButton() {
  const [disabled, setDisabled] = useState(true);

  return (
    <div>
      <h2>Task 23: Enable a Button Using Another Button</h2>
      <button disabled={disabled}>Click Me</button>
      <button onClick={() => setDisabled(false)} style={{ marginLeft: "10px" }}>Enable</button>
    </div>
  );
}
