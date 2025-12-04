import React from "react";
import PostCard from "./PostCard";

export default function Feed({ posts, userId, signAndExecuteTransactionBlock }) {
  return (
    <div className="feed">
      {posts.map((p) => (
        <PostCard
          key={p.id}
          post={p}
          userId={userId}
          signAndExecuteTransactionBlock={signAndExecuteTransactionBlock}
        />
      ))}
    </div>
  );
}
