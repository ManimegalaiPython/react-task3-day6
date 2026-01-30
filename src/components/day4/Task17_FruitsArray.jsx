import React from "react";

export default function Task17_FruitsArray() {
  const fruits = ["Apple", "Banana", "Orange", "Mango"];

  return (
    <div>
      <h2>Task 17: Display a List of Fruits</h2>
      <ul>
        {fruits.map(fruit => <li key={fruit}>{fruit}</li>)}
      </ul>
    </div>
  );
}
