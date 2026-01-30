import React, { useState } from "react";

function Task23_FileUpload() {
  const [file, setFile] = useState(null);

  return (
    <div style={{ padding: "20px" }}>
      <h2>23. File Upload</h2>
      <input type="file" onChange={(e) => setFile(URL.createObjectURL(e.target.files[0]))} />
      {file && <div style={{ marginTop: "10px" }}><img src={file} alt="Preview" width="150" /></div>}
    </div>
  );
}

export default Task23_FileUpload;
