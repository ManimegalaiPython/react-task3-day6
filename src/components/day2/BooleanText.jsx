import { useState } from "react";

function BooleanText() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <>
      <h2>Task 9: Boolean State</h2>

      <p>{isLoggedIn ? "Welcome User!" : "Please Login"}</p>

      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        Toggle
      </button>
    </>
  );
}

export default BooleanText;
