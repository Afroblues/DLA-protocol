// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

interface IDLAAccess {
    function hasRole(bytes32 role, address account) external view returns (bool);
}

contract DLAOracle {
    address public accessContract;
    uint256 public correctionIndex; // Ex: 1035 para 3.5%
    bytes32 public constant FISCAL_ROLE = keccak256("FISCAL_ROLE");

    constructor(address _accessContract, uint256 _initialIndex) {
        accessContract = _accessContract;
        correctionIndex = _initialIndex;
    }

    function updateIndex(uint256 _newIndex) external {
        require(IDLAAccess(accessContract).hasRole(FISCAL_ROLE, msg.sender), "DLA: Nao e fiscal");
        correctionIndex = _newIndex;
    }

    function getLatestIndex() external view returns (uint256) {
        return correctionIndex;
    }
}