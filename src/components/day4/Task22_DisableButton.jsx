import React, { useState } from "react";

export default function Task22_DisableButton() {
  const [disabled, setDisabled] = useState(false);

  return (
    <div>
      <h2>Task 22: Disable a Button Using State</h2>
      <button disabled={disabled}>Click Me</button>
      <button onClick={() => setDisabled(true)} style={{ marginLeft: "10px" }}>Disable</button>
    </div>
  );
}
