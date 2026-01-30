import React, { useState } from "react";

function Task35_LikeDislike() {
  const [like, setLike] = useState(0);
  const [dislike, setDislike] = useState(0);

  return (
    <div style={{ padding: "20px" }}>
      <h2>35. Like / Dislike</h2>
      <button onClick={() => setLike(like + 1)}>👍 {like}</button>
      <button onClick={() => setDislike(dislike + 1)} style={{ marginLeft: "10px" }}>👎 {dislike}</button>
    </div>
  );
}

export default Task35_LikeDislike;
