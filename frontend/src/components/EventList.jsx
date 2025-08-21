import { useEffect, useState } from "react";
import { ethers } from "ethers";

export default function EventList({ contract, refresh }) {
  const [events, setEvents] = useState([]);

  const fetchEvents = async () => {
    try {
      const nextId = await contract.nextEventId();
      const loaded = [];

      for (let i = 0; i < nextId; i++) {
        const event = await contract.events(i);
        if (event.exists) {
          loaded.push({
            id: i,
            name: event.name,
            price: ethers.formatEther(event.price),
            uri: event.uri
          });
        }
      }

      setEvents(loaded);
    } catch (err) {
      console.error("❌ Error fetching events:", err);
    }
  };
  const handleBuyTicket = async (id, price) => {
  try {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const contractWithSigner = contract.connect(signer);

    const tx = await contractWithSigner.buyTicket(id, { value: ethers.parseEther(price) });
    await tx.wait();
    alert("Ticket Bought");
  } catch (err) {
    console.error("Error", err);
    alert("You already bought a ticket for this event");
  }
};


  useEffect(() => {
    if (contract) fetchEvents();
  }, [contract, refresh]);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">All the Events :</h2>
      {events.length === 0 ? (
        <p>No Events</p>
      ) : (
        <ul className="grid gap-4">
          {events.map((event) => (
            <li key={event.id} className="p-4 border rounded shadow">
              <h3 className="text-lg font-semibold">{event.name}</h3>
              <p>Price: {event.price} ETH</p>
              <p>URI: {event.uri}</p>
              <p>ID: {event.id}</p>
              <button className="mt-2 px-4 py-1 bg-blue-500 text-white rounded"  
                onClick={() => handleBuyTicket(event.id, event.price)}>
                Buy Ticket
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
