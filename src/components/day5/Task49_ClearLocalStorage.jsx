import React from "react";

const Task49_ClearLocalStorage = () => {
  const clearStorage = () => {
    localStorage.removeItem("name");
    alert("LocalStorage cleared!");
  };

  return (
    <div>
      <h2>Task 49: Clear Stored Data</h2>
      <button onClick={clearStorage}>Clear LocalStorage</button>
    </div>
  );
};

export default Task49_ClearLocalStorage;
