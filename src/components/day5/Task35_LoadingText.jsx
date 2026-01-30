import React, { useState, useEffect } from "react";

const Task35_LoadingText = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      <h2>Task 35: Loading Text for 2 Seconds</h2>
      {loading ? <p>Loading...</p> : <p>Content Loaded!</p>}
    </div>
  );
};

export default Task35_LoadingText;
