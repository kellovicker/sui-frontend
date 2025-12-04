import React, { useState } from "react";
import { createPost } from "../sui/Social";

export default function CreatePost({ userId, signAndExecuteTransactionBlock }) {
  const [content, setContent] = useState("");

  const handlePost = async () => {
    if (!content.trim()) return alert("Write something first!");
    await createPost(userId, content, signAndExecuteTransactionBlock);
    alert("Post created!");
    setContent("");
  };

  return (
    <div className="create-post">
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="What's happening on Sui?"
      />
      <button onClick={handlePost}>Post</button>
    </div>
  );
}
