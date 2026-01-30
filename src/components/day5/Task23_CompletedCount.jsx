import React, { useState } from "react";

const Task23_CompletedCount = () => {
  const [todos, setTodos] = useState([
    { text: "Learn React", completed: false },
    { text: "Build Project", completed: true },
    { text: "Test App", completed: false },
  ]);

  return (
    <div>
      <h2>Task 23: Completed Todos Count</h2>
      <ul>
        {todos.map((todo, i) => (
          <li key={i} style={{ textDecoration: todo.completed ? "line-through" : "none" }}>
            {todo.text}
          </li>
        ))}
      </ul>
      <p>Completed Todos: {todos.filter(todo => todo.completed).length}</p>
    </div>
  );
};

export default Task23_CompletedCount;
