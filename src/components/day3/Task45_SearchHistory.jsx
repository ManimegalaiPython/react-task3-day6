import React, { useState } from "react";

function Task45_SearchHistory() {
  const [term, setTerm] = useState("");
  const [history, setHistory] = useState([]);

  const search = () => {
    if (!term) return;
    setHistory([term, ...history]);
    setTerm("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>45. Search History</h2>
      <input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Search..." />
      <button onClick={search} style={{ marginLeft: "5px" }}>Search</button>
      <ul>
        {history.map((h, i) => <li key={i}>{h}</li>)}
      </ul>
    </div>
  );
}

export default Task45_SearchHistory;
