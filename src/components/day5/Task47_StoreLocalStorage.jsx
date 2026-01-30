import React, { useState } from "react";

const Task47_StoreLocalStorage = () => {
  const [name, setName] = useState("");

  const saveToLocal = () => {
    localStorage.setItem("name", name);
    alert("Saved to localStorage!");
  };

  return (
    <div>
      <h2>Task 47: Store Data in LocalStorage</h2>
      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={saveToLocal}>Save</button>
    </div>
  );
};

export default Task47_StoreLocalStorage;
