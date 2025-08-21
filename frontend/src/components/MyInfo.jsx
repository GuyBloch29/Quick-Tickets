import { useEffect, useState } from "react";
import { ethers } from "ethers";
import { EVENT_MANAGER_ADDRESS, ABI } from "../config";

export default function MyInfo({ user, contract }) {
  const [balance, setBalance] = useState("0");

  const fetchBalance = async () => {
    try {
      // קבל את כתובת טוקן ה־ERC20 (QTToken) מהחוזה
      const qtTokenAddress = await contract.qtToken();
      const provider = new ethers.BrowserProvider(window.ethereum);
      const erc20Abi = [
        "function balanceOf(address) view returns (uint256)",
        "function symbol() view returns (string)"
      ];
      const token = new ethers.Contract(qtTokenAddress, erc20Abi, provider);
      const raw = await token.balanceOf(user);
      const symbol = await token.symbol();
      setBalance(`${ethers.formatEther(raw)} ${symbol}`);
    } catch (err) {
      console.error("Failed to fetch balance:", err);
      setBalance("0");
    }
  };

  useEffect(() => {
    if (user && contract) fetchBalance();
  }, [user, contract]);

  return (
    <div style={{ marginTop: "2rem" }}>
      <h2>👤 My Info</h2>
      <p>Wallet: {user}</p>
      <p>Loyalty Balance: {balance}</p>
    </div>
  );
}
