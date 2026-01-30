import React, { useState } from "react";

function Task7_Pagination() {
  const items = Array.from({ length: 20 }, (_, i) => `Item ${i + 1}`);
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const totalPages = Math.ceil(items.length / pageSize);
  const currentItems = items.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div style={{ padding: "20px" }}>
      <h2>7. Pagination</h2>
      <ul>
        {currentItems.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
      <div style={{ marginTop: "10px" }}>
        <button onClick={() => setPage(page - 1)} disabled={page === 1}>Prev</button>
        <span style={{ margin: "0 10px" }}>{page}/{totalPages}</span>
        <button onClick={() => setPage(page + 1)} disabled={page === totalPages}>Next</button>
      </div>
    </div>
  );
}

export default Task7_Pagination;
