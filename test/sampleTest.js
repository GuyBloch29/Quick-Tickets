const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("QuickTickets", function () {
  it("should allow buying a ticket and minting tokens", async function () {
    const [owner, user] = await ethers.getSigners();

    const QTToken = await ethers.getContractFactory("QTToken");
    const qtToken = await QTToken.deploy();
    await qtToken.deployed();

    const TicketNFT = await ethers.getContractFactory("TicketNFT");
    const ticketNFT = await TicketNFT.deploy();
    await ticketNFT.deployed();

    const EventManager = await ethers.getContractFactory("EventManager");
    const eventManager = await EventManager.deploy(ticketNFT.address, qtToken.address);
    await eventManager.deployed();

    await qtToken.transferOwnership(eventManager.address);
    await ticketNFT.transferOwnership(eventManager.address);

    await eventManager.createEvent("Cool Event", ethers.utils.parseEther("0.1"), "ipfs://test-uri");

    await eventManager.connect(user).buyTicket(0, { value: ethers.utils.parseEther("0.1") });

    expect(await qtToken.balanceOf(user.address)).to.equal(ethers.utils.parseEther("10"));
  });
});
