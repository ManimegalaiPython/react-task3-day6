import React, { useState } from "react";

function Task32_DataTable() {
  const data = [
    { id: 1, name: "Alice", age: 25, city: "NY" },
    { id: 2, name: "Bob", age: 30, city: "LA" },
    { id: 3, name: "Charlie", age: 28, city: "Chicago" },
  ];

  const [columns, setColumns] = useState({ id: true, name: true, age: true, city: true });

  const toggleColumn = (col) => setColumns({ ...columns, [col]: !columns[col] });

  return (
    <div style={{ padding: "20px" }}>
      <h2>32. Data Table</h2>
      <div>
        {Object.keys(columns).map(col => (
          <label key={col} style={{ marginRight: "10px" }}>
            <input type="checkbox" checked={columns[col]} onChange={() => toggleColumn(col)} /> {col}
          </label>
        ))}
      </div>
      <table border="1" cellPadding="5" style={{ marginTop: "10px", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            {columns.id && <th>ID</th>}
            {columns.name && <th>Name</th>}
            {columns.age && <th>Age</th>}
            {columns.city && <th>City</th>}
          </tr>
        </thead>
        <tbody>
          {data.map(d => (
            <tr key={d.id}>
              {columns.id && <td>{d.id}</td>}
              {columns.name && <td>{d.name}</td>}
              {columns.age && <td>{d.age}</td>}
              {columns.city && <td>{d.city}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Task32_DataTable;
