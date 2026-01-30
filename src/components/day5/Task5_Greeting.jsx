import React from "react";

const Task5_Greeting = () => {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good Morning" : "Good Evening";

  return (
    <div>
      <h2>Task 5: Greeting Message Based on Time</h2>
      <p>{greeting}!</p>
    </div>
  );
};

export default Task5_Greeting;
