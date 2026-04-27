// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";

interface IDLAAccess {
    function hasRole(bytes32 role, address account) external view returns (bool);
}

contract DLANFT is ERC721, ERC721URIStorage {
    address public accessContract;
    uint256 private _tokenIds;
    bytes32 public constant OPERATOR_ROLE = keccak256("OPERATOR_ROLE");

    constructor(address _accessContract) ERC721("DLA Document", "DLAD") {
        require(_accessContract != address(0), "DLA: Endereco de acesso invalido");
        accessContract = _accessContract;
    }

    function mintDocument(address to, string memory uri) public returns (uint256) {
        require(IDLAAccess(accessContract).hasRole(OPERATOR_ROLE, msg.sender), "DLA: Nao e operador");
        
        _tokenIds++;
        uint256 newItemId = _tokenIds;
        _mint(to, newItemId);
        _setTokenURI(newItemId, uri);
        
        return newItemId;
    }

    // --- Overrides Necessários (Apenas estes dois) ---

    /**
     * @dev Sobrescreve a função tokenURI para resolver o conflito entre ERC721 e ERC721URIStorage.
     */
    function tokenURI(uint256 tokenId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (string memory)
    {
        return super.tokenURI(tokenId);
    }

    /**
     * @dev Sobrescreve a função supportsInterface para garantir compatibilidade.
     */
    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}