import React, { useState } from "react";
import { WalletProvider, ConnectButton, useCurrentAccount, useSignAndExecuteTransaction, SuiClientProvider } from "@mysten/dapp-kit";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"; // new
import Navbar from "./components/Navbar";
import CreatePost from "./components/CreeatePost";
import Feed from "./components/Feeds";
import { client } from "./sui/Client";

// Create a QueryClient instance
const queryClient = new QueryClient();

function AppContent() {
  const currentAccount = useCurrentAccount();
  const account = currentAccount?.account;
  const { signAndExecuteTransactionBlock } = useSignAndExecuteTransaction();

  const [userId, setUserId] = useState(account?.address || "");
  const [posts, setPosts] = useState([
    { id: "1", author: "alice", authorId: "0x111", content: "Hello Sui!", likes: 0, retweets: 0 },
    { id: "2", author: "bob", authorId: "0x222", content: "Sui Move is 🔥", likes: 2, retweets: 1 },
  ]);

  if (!account) return <div className="connect-wallet"><ConnectButton /></div>;

  return (
    <>
      <Navbar />
      <div className="container">
        <CreatePost userId={userId} signAndExecuteTransactionBlock={signAndExecuteTransactionBlock} />
        <Feed posts={posts} userId={userId} signAndExecuteTransactionBlock={signAndExecuteTransactionBlock} />
      </div>
    </>
  );
}


export default function App() {
  return (
    <QueryClientProvider client={queryClient}>  {/* Added */}
      <SuiClientProvider client={client}>
        <WalletProvider>
          <AppContent />
        </WalletProvider>
      </SuiClientProvider>
    </QueryClientProvider>
  );
}
