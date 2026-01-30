import React from "react";

export default function Task4_Date() {
  return (
    <div>
      <h2>Task 4: Display Today's Date</h2>
      <p>{new Date().toDateString()}</p>
    </div>
  );
}
