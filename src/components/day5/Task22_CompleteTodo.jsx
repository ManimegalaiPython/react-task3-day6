import React, { useState } from "react";

const Task22_CompleteTodo = () => {
  const [todos, setTodos] = useState([
    { text: "Learn React", completed: false },
    { text: "Build Project", completed: false },
  ]);

  const toggleComplete = (index) => {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  return (
    <div>
      <h2>Task 22: Mark Todo as Completed</h2>
      <ul>
        {todos.map((todo, i) => (
          <li
            key={i}
            onClick={() => toggleComplete(i)}
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
              cursor: "pointer",
            }}
          >
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Task22_CompleteTodo;
