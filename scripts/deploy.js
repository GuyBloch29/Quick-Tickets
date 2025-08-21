const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("🚀 Starting deployment...");
  const [deployer] = await hre.ethers.getSigners();

  const QTToken = await hre.ethers.getContractFactory("QTToken");
  const qtToken = await QTToken.deploy(deployer.address);
  await qtToken.waitForDeployment();

  const TicketNFT = await hre.ethers.getContractFactory("TicketNFT");
  const ticketNFT = await TicketNFT.deploy(deployer.address);
  await ticketNFT.waitForDeployment();

  const EventManager = await hre.ethers.getContractFactory("EventManager");
  const eventManager = await EventManager.deploy(ticketNFT.target, qtToken.target);
  await eventManager.waitForDeployment();

  // העברת בעלות
  await qtToken.transferOwnership(eventManager.target);
  await ticketNFT.transferOwnership(eventManager.target);

  console.log("✅ Contracts deployed:");
  console.log("QTToken:       ", qtToken.target);
  console.log("TicketNFT:     ", ticketNFT.target);
  console.log("EventManager:  ", eventManager.target);

  // 🧠 שליפת ABI
  const eventManagerArtifact = await hre.artifacts.readArtifact("EventManager");

  // ✍️ יצירת config.js בפרונטאנד
  const configPath = path.join(__dirname, "../frontend/src/config.js");
  const content = `
export const EVENT_MANAGER_ADDRESS = "${eventManager.target}";
export const ABI = ${JSON.stringify(eventManagerArtifact.abi, null, 2)};
`;
  fs.writeFileSync(configPath, content);
  console.log("📦 config.js written to frontend/src/config.js ✅");
}

main().catch((error) => {
  console.error("❌ Deployment error:", error);
  process.exitCode = 1;
});
