import React, { useState, useEffect } from "react";

function App() {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/comments")
      .then(res => res.json())
      .then(data => setComments(data));
  }, []);

  return (
    <div>
      <h2>Comments</h2>
      {comments.map(c => (
        <p key={c.id}>{c.text}</p>
      ))}
    </div>
  );
}

export default App;
