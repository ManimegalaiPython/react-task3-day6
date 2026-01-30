import React from "react";

export default function Task19_ListWithIndex() {
  const fruits = ["Apple", "Banana", "Orange", "Mango"];

  return (
    <div>
      <h2>Task 19: Show Index Number With List Items</h2>
      <ul>
        {fruits.map((fruit, index) => <li key={index}>{index + 1}. {fruit}</li>)}
      </ul>
    </div>
  );
}
