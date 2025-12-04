import { TransactionBlock } from "@mysten/sui.js/transactions";
import { client } from "./Client";

export const PACKAGE_ID = "0xYOUR_PACKAGE_ID"; // replace with your Sui package ID
export const MODULE = "suiapp";

// Create Post
export async function createPost(userId, content, signAndExecuteTransactionBlock) {
  const tx = new TransactionBlock();
  tx.moveCall({
    target: `${PACKAGE_ID}::${MODULE}::create_post`,
    arguments: [tx.object(userId), tx.pure(content)],
  });
  return await signAndExecuteTransactionBlock({ transactionBlock: tx });
}

// Like Post
export async function likePost(userId, postId, signAndExecuteTransactionBlock) {
  const tx = new TransactionBlock();
  tx.moveCall({
    target: `${PACKAGE_ID}::${MODULE}::like_post`,
    arguments: [tx.object(userId), tx.object(postId)],
  });
  return await signAndExecuteTransactionBlock({ transactionBlock: tx });
}

// Retweet Post
export async function retweetPost(userId, postId, authorId, signAndExecuteTransactionBlock) {
  const tx = new TransactionBlock();
  tx.moveCall({
    target: `${PACKAGE_ID}::${MODULE}::retweet`,
    arguments: [tx.object(userId), tx.object(postId), tx.object(authorId)],
  });
  return await signAndExecuteTransactionBlock({ transactionBlock: tx });
}
