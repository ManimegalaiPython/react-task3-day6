import React, { useState } from "react";

function Task36_LoadingSpinner() {
  const [loading, setLoading] = useState(false);

  const fakeApiCall = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>36. Loading Spinner</h2>
      <button onClick={fakeApiCall}>Fetch Data</button>
      {loading && <div style={{ marginTop: "10px" }}>🔄 Loading...</div>}
    </div>
  );
}

export default Task36_LoadingSpinner;
