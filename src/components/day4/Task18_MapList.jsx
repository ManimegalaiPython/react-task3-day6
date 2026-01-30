import React from "react";

export default function Task18_MapList() {
  const fruits = ["Apple", "Banana", "Orange", "Mango"];

  return (
    <div>
      <h2>Task 18: Display List Items Using map()</h2>
      <ul>
        {fruits.map((fruit, index) => <li key={index}>{fruit}</li>)}
      </ul>
    </div>
  );
}
