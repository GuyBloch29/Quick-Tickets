import { useState, useEffect } from "react";
import { ethers } from "ethers";

export default function RedeemDiscount({ contract }) {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState("");
  const [tokenAmount, setTokenAmount] = useState("");

  useEffect(() => {
    const loadEvents = async () => {
      try {
        const count = await contract.nextEventId();
        const result = [];

        for (let i = 0; i < count; i++) {
          const e = await contract.events(i);
          if (e.exists) {
            result.push({
              id: i,
              name: e.name,
              price: e.price.toString()
            });
          }
        }

        setEvents(result);
      } catch (err) {
        console.error("Failed to load events:", err);
      }
    };

    if (contract) loadEvents();
  }, [contract]);

  const handleRedeem = async () => {
    try {
      const eventId = BigInt(selectedEvent);
      const discountTokens = BigInt(tokenAmount);

      const selected = events.find(e => e.id === Number(selectedEvent));
      if (!selected) {
        alert("Invalid event selected");
        return;
      }

      const eventPrice = BigInt(selected.price);
      const discount = discountTokens * 10n ** 16n;
      const maxDiscount = eventPrice / 2n;
      const appliedDiscount = discount > maxDiscount ? maxDiscount : discount;
      const finalPrice = eventPrice - appliedDiscount;

      const tx = await contract.redeemDiscount(eventId, discountTokens, {
        value: finalPrice.toString()
      });

      await tx.wait();
      alert("Discount redeemed & ticket issued!");
      setTokenAmount("");
    } catch (err) {
      console.error("Failed to redeem discount:", err);
      alert("Error: " + (err?.reason || err?.message));
    }
  };

  return (
    <div style={{ marginTop: "2rem" }}>
      <h2>🎁 Redeem Discount</h2>

      <select
        value={selectedEvent}
        onChange={(e) => setSelectedEvent(e.target.value)}
      >
        <option value="">Select an event</option>
        {events.map((e) => (
          <option key={e.id} value={e.id}>
            {e.name} (ID: {e.id}) - {ethers.formatEther(e.price)} ETH
          </option>
        ))}
      </select>
      <br />

      <input
        placeholder="QTT Token Amount"
        value={tokenAmount}
        onChange={(e) => setTokenAmount(e.target.value)}
      /><br />

      <button
        onClick={handleRedeem}
        disabled={!selectedEvent || !tokenAmount}
      >
        Redeem Discount & Buy
      </button>
    </div>
  );
}
