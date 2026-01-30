import { useState } from "react";

function ClickCounter() {
  const [clicks, setClicks] = useState(0);

  return (
    <>
      <h2>Task 10: Click Counter</h2>
      <p>Total Clicks: {clicks}</p>
      <button onClick={() => setClicks(clicks + 1)}>
        Click Me
      </button>
    </>
  );
}

export default ClickCounter;
