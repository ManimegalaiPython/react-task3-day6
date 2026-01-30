import React, { useState, useEffect } from "react";

function Task41_NotesApp() {
  const [notes, setNotes] = useState(() => {
    return JSON.parse(localStorage.getItem("notes")) || [];
  });
  const [input, setInput] = useState("");

  const addNote = () => {
    if (!input) return;
    const updated = [...notes, input];
    setNotes(updated);
    localStorage.setItem("notes", JSON.stringify(updated));
    setInput("");
  };

  const deleteNote = (index) => {
    const updated = notes.filter((_, i) => i !== index);
    setNotes(updated);
    localStorage.setItem("notes", JSON.stringify(updated));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>41. Notes App</h2>
      <input 
        type="text" 
        placeholder="Add note..." 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
      />
      <button onClick={addNote} style={{ marginLeft: "5px" }}>Add</button>
      <ul>
        {notes.map((note, i) => (
          <li key={i}>
            {note} <button onClick={() => deleteNote(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Task41_NotesApp;
