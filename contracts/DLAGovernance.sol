// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

interface IDLAAccess {
    function hasRole(bytes32 role, address account) external view returns (bool);
}

contract DLAGovernance {
    IDLAAccess public access;

    constructor(address _access) {
        access = IDLAAccess(_access);
    }

    function proposeExecution(address target, bytes memory data) external {
        require(access.hasRole(0x00, msg.sender), "DLA: Apenas Admin");
        (bool success, ) = target.call(data);
        require(success, "DLA: Falha na execucao");
    }
}