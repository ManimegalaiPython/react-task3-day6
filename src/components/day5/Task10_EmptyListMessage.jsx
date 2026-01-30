import React from "react";

const Task10_EmptyListMessage = () => {
  const items = []; // empty array

  return (
    <div>
      <h2>Task 10: Show "No items available" if List is Empty</h2>
      {items.length === 0 ? (
        <p>No items available</p>
      ) : (
        <ul>
          {items.map(item => <li key={item.id}>{item.name}</li>)}
        </ul>
      )}
    </div>
  );
};

export default Task10_EmptyListMessage;
