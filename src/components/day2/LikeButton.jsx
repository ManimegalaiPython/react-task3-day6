import { useState } from "react";

function LikeButton() {
  const [likes, setLikes] = useState(0);

  return (
    <>
      <h2>Task 14: Like Button</h2>
      <button onClick={() => setLikes(likes + 1)}>👍 Like</button>
      <p>Likes: {likes}</p>
    </>
  );
}

export default LikeButton;
