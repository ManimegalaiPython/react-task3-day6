import React, { useState } from "react";

const Task50_FormListFilter = () => {
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");

  const addItem = () => {
    if (!input.trim()) return;
    setItems([...items, input]);
    setInput("");
  };

  const deleteItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const filteredItems = items.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h2>Task 50: Input + List + Filter</h2>

      {/* Add item */}
      <div style={styles.row}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add item"
          style={styles.input}
          onKeyDown={(e) => e.key === "Enter" && addItem()}
        />
        <button onClick={addItem} style={styles.button}>
          Add
        </button>
      </div>

      {/* Search */}
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search items"
        style={styles.search}
      />

      {/* List */}
      <ul style={styles.list}>
        {filteredItems.length === 0 && <p>No items found</p>}
        {filteredItems.map((item, index) => (
          <li key={index} style={styles.listItem}>
            {item}
            <button
              onClick={() => deleteItem(index)}
              style={styles.deleteBtn}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

const styles = {
  container: {
    padding: "20px",
    maxWidth: "400px",
    background: "#f9f9f9",
    borderRadius: "8px",
  },
  row: {
    display: "flex",
    gap: "5px",
    marginBottom: "10px",
  },
  input: {
    flex: 1,
    padding: "6px",
  },
  search: {
    width: "100%",
    padding: "6px",
    marginBottom: "10px",
  },
  button: {
    padding: "6px 10px",
    cursor: "pointer",
  },
  list: {
    padding: 0,
    listStyle: "none",
  },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "6px",
    background: "#fff",
    marginBottom: "5px",
    borderRadius: "4px",
  },
  deleteBtn: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
  },
};

export default Task50_FormListFilter;
