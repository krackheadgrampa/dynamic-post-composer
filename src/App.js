import React, { useState } from "react";
import "./App.css";

function App() {

  const [selectedPlatform, setSelectedPlatform] = useState("Twitter");
  const [post, setPost] = useState("");

  let maxCharacters = 280;

  if (selectedPlatform === "Instagram") {
    maxCharacters = 2200;
  }
  else if (selectedPlatform === "LinkedIn") {
    maxCharacters = 3000;
  }

  const totalCharacters = post.length;

  let message = "";
  let color = "green";

  if (totalCharacters > maxCharacters) {
    message = "Character limit exceeded!";
    color = "red";
  }
  else if (totalCharacters >= maxCharacters - 20) {
    message = "You are close to the character limit.";
    color = "orange";
  }
  else {
    message = "Your post is ready.";
    color = "green";
  }

  function handlePlatformChange(event) {
    setSelectedPlatform(event.target.value);
    setPost("");
  }

  function handlePostChange(event) {
    setPost(event.target.value);
  }

  return (
    <div className="container">

      <h1>Dynamic Post Composer</h1>

      <div className="card">

        <label>Select Platform</label>

        <select
          value={selectedPlatform}
          onChange={handlePlatformChange}
        >
          <option>Twitter</option>
          <option>Instagram</option>
          <option>LinkedIn</option>
        </select>

        <label>Write Your Post</label>

        <textarea
          placeholder="Type your post here..."
          value={post}
          onChange={handlePostChange}
        ></textarea>

        <div className="details">

          <p>
            Characters : {totalCharacters}/{maxCharacters}
          </p>

          <p style={{ color: color }}>
            {message}
          </p>

        </div>

        <button disabled={totalCharacters > maxCharacters}>
          Publish
        </button>

      </div>

    </div>
  );
}

export default App;