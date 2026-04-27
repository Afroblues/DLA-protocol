// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/access/AccessControl.sol";

contract DLAAccess is AccessControl {
    bytes32 public constant FISCAL_ROLE = keccak256("FISCAL_ROLE");
    bytes32 public constant OPERATOR_ROLE = keccak256("OPERATOR_ROLE");

    address public tokenContract;
    address public nftContract;
    address public stakingContract;
    address public governanceContract;
    address public oracleContract;

    event ContractAddressUpdated(string indexed contractType, address indexed newAddress);

    constructor(address admin) {
        _grantRole(DEFAULT_ADMIN_ROLE, admin);
    }

    function setTokenContract(address _addr) external onlyRole(DEFAULT_ADMIN_ROLE) {
        tokenContract = _addr;
        emit ContractAddressUpdated("TOKEN", _addr);
    }

    function setNFTContract(address _addr) external onlyRole(DEFAULT_ADMIN_ROLE) {
        nftContract = _addr;
        emit ContractAddressUpdated("NFT", _addr);
    }

    function setStakingContract(address _addr) external onlyRole(DEFAULT_ADMIN_ROLE) {
        stakingContract = _addr;
        emit ContractAddressUpdated("STAKING", _addr);
    }

    function setGovernanceContract(address _addr) external onlyRole(DEFAULT_ADMIN_ROLE) {
        governanceContract = _addr;
        emit ContractAddressUpdated("GOVERNANCE", _addr);
    }

    function setOracleContract(address _addr) external onlyRole(DEFAULT_ADMIN_ROLE) {
        oracleContract = _addr;
        emit ContractAddressUpdated("ORACLE", _addr);
    }
}