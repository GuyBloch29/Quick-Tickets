// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./TicketNFT.sol";
import "./QTToken.sol";

contract EventManager {
    struct Event {
        string name;
        uint256 price;
        string uri;
        bool exists;
    }

    address public owner;
    TicketNFT public ticketNFT;
    QTToken public qtToken;

    uint256 public nextEventId;
    mapping(uint256 => Event) public events;

    // ✅ מנגנון למניעת קניית אותו אירוע פעמיים
    mapping(uint256 => mapping(address => bool)) public hasTicket;

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    constructor(address _ticketNFT, address _qtToken) {
        owner = msg.sender;
        ticketNFT = TicketNFT(_ticketNFT);
        qtToken = QTToken(_qtToken);
    }

    function createEvent(string memory name, uint256 price, string memory uri) external {
        events[nextEventId] = Event(name, price, uri, true);
        nextEventId++;
    }

    function buyTicket(uint256 eventId) external payable {
        Event memory e = events[eventId];
        require(e.exists, "Event not found");
        require(!hasTicket[eventId][msg.sender], "You already bought a ticket for this event");
        require(msg.value >= e.price, "Insufficient ETH");

        ticketNFT.mint(msg.sender, e.uri);
        qtToken.mint(msg.sender, 10 * 10 ** 18);
        hasTicket[eventId][msg.sender] = true; // ✅ סימון הרכישה
    }

    function redeemDiscount(uint256 eventId, uint256 discountTokens) external payable {
        require(events[eventId].exists, "Event not found");
        require(!hasTicket[eventId][msg.sender], "You already bought a ticket for this event");

        Event memory e = events[eventId];

        uint256 maxDiscount = e.price / 2; // Max 50%
        uint256 discount = discountTokens * 1e16; // 1 QTT = 0.01 ETH
        if (discount > maxDiscount) {
            discount = maxDiscount;
        }

        require(msg.value >= e.price - discount, "Insufficient ETH after discount");

        qtToken.burnFrom(msg.sender, discountTokens * 1e18);
        ticketNFT.mint(msg.sender, e.uri);
        hasTicket[eventId][msg.sender] = true; // ✅ סימון הרכישה
    }

    function getTicketNFT() public view returns (address) {
        return address(ticketNFT);
    }

    function getQTToken() public view returns (address) {
        return address(qtToken);
    }
}
