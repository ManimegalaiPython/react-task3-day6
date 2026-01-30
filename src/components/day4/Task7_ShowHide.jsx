import React, { useState } from "react";

export default function Task7_ShowHide() {
  const [visible, setVisible] = useState(true);
  return (
    <div>
      <h2>Task 7: Show or Hide Text</h2>
      <button onClick={() => setVisible(!visible)}>Show / Hide</button>
      {visible && <p>This text is visible</p>}
    </div>
  );
}
