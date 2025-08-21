import { useEffect, useState } from "react";
import ConnectWallet from "./components/ConnectWallet";
import EventList from "./components/EventList";
import MyInfo from "./components/MyInfo";
import CreateEvent from "./components/CreateEvent";
import MyTickets from "./components/MyTickets";
import RedeemDiscount from "./components/RedeemDiscount";
import { EVENT_MANAGER_ADDRESS, ABI } from "./config";
import { ethers } from "ethers";
import './App.css';

export default function App() {
  const [user, setUser] = useState("");
  const [contract, setContract] = useState(null);
  const [nftContract, setNftContract] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(false);

  const handleConnect = async (userAddress) => {
    try {
      setUser(userAddress);
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const eventManager = new ethers.Contract(EVENT_MANAGER_ADDRESS, ABI, signer);
      setContract(eventManager);

      const ticketNFTAddress = await eventManager.getTicketNFT();

      const nftAbi = [
        "function balanceOf(address) view returns (uint256)",
        "function tokenOfOwnerByIndex(address,uint256) view returns (uint256)",
        "function tokenURI(uint256) view returns (string)",
        "function balanceOfTokens(address owner) view returns (uint256[] memory)"
      ];
      const nft = new ethers.Contract(ticketNFTAddress, nftAbi, signer);
      setNftContract(nft);
    } catch (error) {
      console.error("⚠️ Error connecting wallet or loading contracts:", error);
      alert("שגיאה בהתחברות או בטעינת החוזים. ודא שהארנק שלך מחובר לרשת הנכונה.");
    }
  };

  return (
    <div className="AppContainer">
      <h1>🎟️ QuickTickets</h1>
      <ConnectWallet onConnected={handleConnect} />
      {user && contract && (
        <>
          <section>
            <CreateEvent contract={contract} onEventCreated={() => setRefreshTrigger(!refreshTrigger)} />
          </section>

          <section>
            <EventList contract={contract} refresh={refreshTrigger} />
          </section>

          <section>
            <RedeemDiscount contract={contract} />
          </section>

          <section>
            <MyTickets user={user} nftContract={nftContract} />
          </section>

          <section>
            <MyInfo user={user} contract={contract} />
          </section>
        </>
      )}
    </div>
  );
}
