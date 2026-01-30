import React, { useState } from "react";

export default function Task20_ConditionalMessage() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <h2>Task 20: Conditionally Show a Message</h2>
      <button onClick={() => setShow(!show)}>Show / Hide Message</button>
      {show && <p>This message is conditionally displayed!</p>}
    </div>
  );
}
