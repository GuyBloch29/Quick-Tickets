import { useState } from "react";
import { ethers } from "ethers";

export default function CreateEvent({ contract, onEventCreated }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [uri, setUri] = useState("");

  const handleCreate = async () => {
    try {
      const tx = await contract.createEvent(name, ethers.parseEther(price), uri);
      await tx.wait();
      alert("Event created!");
       if (typeof window.fetchEvents === "function") {
       window.fetchEvents(); 
      }
      setName(""); setPrice(""); setUri("");
      onEventCreated(); 
    } catch (err) {
      console.error(err);
      alert("Failed to create event.");
    }
  };

  return (
    <div className="mt-6 border p-4 rounded shadow">
      <h2 className="text-lg font-bold mb-2">Create new event :</h2>
      <input className="border p-1 block w-full mb-2" placeholder="Event name" value={name} onChange={e => setName(e.target.value)} />
      <input className="border p-1 block w-full mb-2" placeholder="Price in ETH" value={price} onChange={e => setPrice(e.target.value)} />
      <input className="border p-1 block w-full mb-2" placeholder="Token URI (description)" value={uri} onChange={e => setUri(e.target.value)} />
      <button className="bg-green-600 text-white px-4 py-1 rounded" onClick={handleCreate}>Create new event</button>
    </div>
  );
}
