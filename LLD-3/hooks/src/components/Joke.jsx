import React, { useEffect, useState } from "react";

//custom hook
function useHomework(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return;
    setLoading(true);
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Something went wrong");
        return res.json();
      })
      .then((data) => {
        setData(data);
        setError(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [url]);
  return { data, loading, error };
}

function Joke() {
  const { data, loading, error } = useHomework(
    "https://official-joke-api.appspot.com/random_joke"
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  return (
    <div>
      <p>{data.setup}</p>
      <strong>{data.punchline}</strong>
    </div>
  );
}

export default Joke;
