import { useState, useEffect } from "react";

export default function MyTickets({ user, nftContract }) {
  const [tokens, setTokens] = useState([]);

  const loadTokens = async () => {
    try {
      const tokenIds = await nftContract.balanceOfTokens(user);

      const owned = [];
      for (let i = 0; i < tokenIds.length; i++) {
        const tokenId = tokenIds[i];
        const uri = await nftContract.tokenURI(tokenId);
        owned.push({ tokenId: tokenId.toString(), uri });
      }

      setTokens(owned);
    } catch (err) {
      console.error("Failed to load tickets:", err);
    }
  };

  useEffect(() => {
    if (user && nftContract) {
      loadTokens();
    }
  }, [user, nftContract]);

  return (
    <div style={{ marginTop: "2rem" }}>
      <h2>🎫 My Tickets</h2>
      {tokens.length === 0 && <p>No tickets found.</p>}
      {tokens.map((t) => (
        <div key={t.tokenId}>
          <p># {t.tokenId}</p>
          <p>URI: {t.uri}</p>
        </div>
      ))}
    </div>
  );
}
