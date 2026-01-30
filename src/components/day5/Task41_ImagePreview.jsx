import React, { useState } from "react";

const Task41_ImagePreview = () => {
  const [url, setUrl] = useState("");

  return (
    <div>
      <h2>Task 41: Show Image Preview</h2>
      <input
        type="text"
        placeholder="Enter Image URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />
      {url && <img src={url} alt="Preview" style={{ width: "150px", marginTop: "10px" }} />}
    </div>
  );
};

export default Task41_ImagePreview;
