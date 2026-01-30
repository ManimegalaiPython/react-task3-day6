import React, { useState, useEffect } from "react";

const Task48_RetrieveLocalStorage = () => {
  const [name, setName] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("name");
    if (stored) setName(stored);
  }, []);

  return (
    <div>
      <h2>Task 48: Retrieve LocalStorage on Reload</h2>
      <p>Stored Name: {name || "No data found"}</p>
    </div>
  );
};

export default Task48_RetrieveLocalStorage;
