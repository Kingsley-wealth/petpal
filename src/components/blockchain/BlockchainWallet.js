import React, { useState, useEffect } from "react";

const BlockchainWallet = () => {
  const [walletAddress, setWalletAddress] = useState("");
  const [isConnected, setIsConnected] = useState(false);

  const connectWallet = async () => {
    // TODO: Implement wallet connection logic
    try {
      // Check if MetaMask is installed
      if (typeof window.ethereum !== "undefined") {
        // Request account access
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
        setWalletAddress(accounts[0]);
        setIsConnected(true);
      } else {
        alert("Please install MetaMask to use blockchain features!");
      }
    } catch (error) {
      console.error("Error connecting wallet:", error);
    }
  };

  return (
    <div className="blockchain-wallet-container">
      <h2>Blockchain Records</h2>

      {!isConnected ? (
        <button onClick={connectWallet} className="connect-wallet-btn">
          Connect Wallet
        </button>
      ) : (
        <div className="wallet-info">
          <p>Connected Wallet: {walletAddress}</p>
          <div className="record-actions">
            <button>View Health Records</button>
            <button>Add New Record</button>
          </div>
        </div>
      )}

      <div className="blockchain-records">
        <h3>Verified Records</h3>
        {/* TODO: Add blockchain record display */}
      </div>
    </div>
  );
};

export default BlockchainWallet;
