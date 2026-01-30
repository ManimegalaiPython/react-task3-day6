import React, { useState } from "react";

const Task24_FilterTodos = () => {
  const [todos] = useState([
    { text: "Learn React", completed: true },
    { text: "Build Project", completed: false },
    { text: "Test App", completed: true },
  ]);
  const [filter, setFilter] = useState("All");

  const filtered = todos.filter(todo => {
    if (filter === "Completed") return todo.completed;
    if (filter === "Pending") return !todo.completed;
    return true;
  });

  return (
    <div>
      <h2>Task 24: Filter Todos</h2>
      <div>
        <button onClick={() => setFilter("All")}>All</button>
        <button onClick={() => setFilter("Completed")}>Completed</button>
        <button onClick={() => setFilter("Pending")}>Pending</button>
      </div>
      <ul>
        {filtered.map((todo, i) => (
          <li key={i} style={{ textDecoration: todo.completed ? "line-through" : "none" }}>
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Task24_FilterTodos;
