import React from "react";

function Greeting() {
  const hour = new Date().getHours();
  const message = hour < 12 ? "Good Morning ☀️" : "Good Evening 🌙";

  return (
    <>
      <h2>Task 17: Greeting App</h2>
      <p>{message}</p>
    </>
  );
}

export default Greeting;
