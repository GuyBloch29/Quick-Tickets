// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract TicketNFT is ERC721URIStorage, Ownable {
    uint256 public nextTokenId;

    mapping(address => uint256[]) public ownedTokens;

    constructor(address initialOwner) ERC721("QuickTicket NFT", "QTNFT") Ownable(initialOwner) {}

    function mint(address to, string memory tokenURI) external onlyOwner {
        _safeMint(to, nextTokenId);
        _setTokenURI(nextTokenId, tokenURI);
        ownedTokens[to].push(nextTokenId);
        nextTokenId++;
    }

    function balanceOfTokens(address owner) public view returns (uint256[] memory) {
          uint256 balance = balanceOf(owner);
          uint256[] memory tokens = new uint256[](balance);
          uint256 count = 0;

        for (uint256 i = 0; i < nextTokenId; i++) {
            try this.ownerOf(i) returns (address tokenOwner) {
                if (tokenOwner == owner) {
                    tokens[count] = i;
                    count++;
                }
            } catch {
            // Token does not exist, skip
            }
        }

        return tokens;
    }


}
