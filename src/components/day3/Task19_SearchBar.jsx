import React, { useState } from "react";

function Task19_SearchBar() {
  const items = ["Apple", "Banana", "Orange", "Mango"];
  const [search, setSearch] = useState("");

  const highlight = (text) => {
    const regex = new RegExp(`(${search})`, "gi");
    return text.replace(regex, (match) => `<mark>${match}</mark>`);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>19. Search Bar Highlight</h2>
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." />
      <ul>
        {items.map((item, i) => (
          <li key={i} dangerouslySetInnerHTML={{ __html: highlight(item) }}></li>
        ))}
      </ul>
    </div>
  );
}

export default Task19_SearchBar;
