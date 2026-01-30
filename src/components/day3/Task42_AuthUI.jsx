import React, { useState } from "react";

function Task42_AuthUI() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState("");

  const login = () => {
    setLoggedIn(true);
    setUser("DemoUser");
  };

  const logout = () => {
    setLoggedIn(false);
    setUser("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>42. Authentication UI</h2>
      {loggedIn ? (
        <div>
          <p>Welcome, {user}!</p>
          <button onClick={logout}>Logout</button>
        </div>
      ) : (
        <button onClick={login}>Login</button>
      )}
    </div>
  );
}

export default Task42_AuthUI;
