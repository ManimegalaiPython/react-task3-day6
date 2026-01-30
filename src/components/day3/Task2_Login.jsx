import React, { useState } from "react";

function Task2_Login() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <div style={{ padding: "20px" }}>
      <h2>2. Login/Logout</h2>
      {loggedIn ? (
        <>
          <p>Welcome, User!</p>
          <button onClick={() => setLoggedIn(false)}>Logout</button>
        </>
      ) : (
        <button onClick={() => setLoggedIn(true)}>Login</button>
      )}
    </div>
  );
}

export default Task2_Login;
