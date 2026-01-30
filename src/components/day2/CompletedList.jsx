import React, { useState } from "react";

function CompletedList() {
  const [items, setItems] = useState([
    { text: "Buy groceries", completed: false },
    { text: "Read book", completed: false },
    { text: "Exercise", completed: false },
  ]);

  const toggleComplete = (index) => {
    const newItems = [...items];
    newItems[index].completed = !newItems[index].completed;
    setItems(newItems);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>29. Completed List</h2>
      <ul>
        {items.map((item, i) => (
          <li
            key={i}
            style={{
              textDecoration: item.completed ? "line-through" : "none",
              cursor: "pointer",
            }}
            onClick={() => toggleComplete(i)}
          >
            {item.text}
          </li>
        ))}
      </ul>
      <p>Click an item to mark completed.</p>
    </div>
  );
}

export default CompletedList;
