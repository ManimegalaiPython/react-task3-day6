import React, { useState } from "react";

function Task1_TodoApp() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const addTodo = () => {
    if (!text) return;
    if (editIndex !== null) {
      const newTodos = [...todos];
      newTodos[editIndex].text = text;
      setTodos(newTodos);
      setEditIndex(null);
    } else {
      setTodos([...todos, { text, completed: false }]);
    }
    setText("");
  };

  const deleteTodo = (i) => setTodos(todos.filter((_, idx) => idx !== i));
  const toggleComplete = (i) => {
    const newTodos = [...todos];
    newTodos[i].completed = !newTodos[i].completed;
    setTodos(newTodos);
  };
  const editTodo = (i) => {
    setText(todos[i].text);
    setEditIndex(i);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>1. Todo App</h2>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add todo" />
      <button onClick={addTodo} style={{ marginLeft: "5px" }}>
        {editIndex !== null ? "Update" : "Add"}
      </button>
      <ul>
        {todos.map((t, i) => (
          <li key={i} style={{ textDecoration: t.completed ? "line-through" : "none" }}>
            {t.text}{" "}
            <button onClick={() => toggleComplete(i)}>Toggle</button>
            <button onClick={() => editTodo(i)}>Edit</button>
            <button onClick={() => deleteTodo(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Task1_TodoApp;
