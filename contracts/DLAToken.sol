// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";

interface IDLAAccess {
    function hasRole(bytes32 role, address account) external view returns (bool);
}

contract DLAToken is ERC20, ERC20Burnable {
    address public accessContract;
    bytes32 public constant MINTER_ROLE = keccak256("MINTER_ROLE");

    constructor(address _accessContract, uint256 initialSupply) ERC20("DLA Token", "DLAT") {
        accessContract = _accessContract;
        _mint(msg.sender, initialSupply);
    }

    modifier onlyMinter() {
        require(IDLAAccess(accessContract).hasRole(MINTER_ROLE, msg.sender) || 
                IDLAAccess(accessContract).hasRole(0x00, msg.sender), "DLA: Sem permissao");
        _;
    }

    function mint(address to, uint256 amount) external onlyMinter {
        _mint(to, amount);
    }
}