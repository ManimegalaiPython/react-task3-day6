import { useEffect, useState } from "react";

function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);

  return (
    <>
      <h2>Task 19: Loader</h2>
      <p>{loading ? "Loading..." : "Content Loaded Successfully!"}</p>
    </>
  );
}

export default Loader;
