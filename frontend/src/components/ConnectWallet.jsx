import { useState, useEffect } from "react";
import { ethers } from "ethers";

export default function ConnectWallet({ onConnected }) {
  const [account, setAccount] = useState("");

  const connect = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
        setAccount(accounts[0]);
        onConnected(accounts[0]);
      } catch (err) {
        console.error("User rejected connection", err);
      }
    } else {
      alert("MetaMask not detected");
    }
  };

  const disconnect = () => {
    setAccount("");
    onConnected("");
  };

  useEffect(() => {
    if (window.ethereum && window.ethereum.selectedAddress) {
      setAccount(window.ethereum.selectedAddress);
      onConnected(window.ethereum.selectedAddress);
    }
  }, []);

  return (
    <div style={{ marginBottom: "1rem" }}>
      {account ? (
        <>
          <button onClick={disconnect} style={{ marginRight: "1rem" }}>
            🔌 Disconnect
          </button>
          <span>Connected: {account.slice(0, 6)}...{account.slice(-4)}</span>
        </>
      ) : (
        <button onClick={connect}>🔗 Connect Wallet</button>
      )}
    </div>
  );
}
