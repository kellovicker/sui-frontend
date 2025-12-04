import React from "react";
import { likePost, retweetPost } from "../sui/Social";

export default function PostCard({ post, userId, signAndExecuteTransactionBlock }) {
  const handleLike = async () => {
    await likePost(userId, post.id, signAndExecuteTransactionBlock);
    alert("Liked!");
  };

  const handleRetweet = async () => {
    await retweetPost(userId, post.id, post.authorId, signAndExecuteTransactionBlock);
    alert("Retweeted!");
  };

  return (
    <div className="post-card">
      <h4>@{post.author}</h4>
      <p>{post.content}</p>
      <div className="actions">
        <button onClick={handleLike}>❤️ {post.likes}</button>
        <button onClick={handleRetweet}>🔁 {post.retweets}</button>
      </div>
    </div>
  );
}
