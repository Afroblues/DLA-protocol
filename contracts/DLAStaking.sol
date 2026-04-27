// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

// Interface corrigida para comunicação com o Registry
interface IDLAAccess {
    function tokenContract() external view returns (address);
    function oracleContract() external view returns (address);
}

interface IDLAOracle {
    function getLatestIndex() external view returns (uint256);
}

interface IDLAToken is IERC20 {
    function mint(address to, uint256 amount) external;
}

contract DLAStaking {
    IDLAAccess public access;
    mapping(address => uint256) public stakedAmounts;

    event Staked(address indexed user, uint256 amount);
    event Withdrawn(address indexed user, uint256 amount, uint256 reward);

    constructor(address _access) {
        require(_access != address(0), "DLA: Endereco de acesso invalido");
        access = IDLAAccess(_access);
    }

    function stake(uint256 _amount) external {
        require(_amount > 0, "DLA: Quantidade deve ser maior que zero");
        
        address tokenAddr = access.tokenContract();
        require(tokenAddr != address(0), "DLA: Token nao registrado");
        
        IERC20(tokenAddr).transferFrom(msg.sender, address(this), _amount);
        stakedAmounts[msg.sender] += _amount;

        emit Staked(msg.sender, _amount);
    }

    function withdraw() external {
        uint256 amount = stakedAmounts[msg.sender];
        require(amount > 0, "DLA: Sem saldo em staking");

        address oracleAddr = access.oracleContract();
        address tokenAddr = access.tokenContract();
        
        // Consulta o índice (Ex: 1035 para 3,5%)
        uint256 index = IDLAOracle(oracleAddr).getLatestIndex();
        
        // Cálculo da Recompensa: (Stake * 1.035)
        uint256 total = (amount * index) / 1000;
        uint256 reward = total - amount;

        stakedAmounts[msg.sender] = 0;

        // Devolve o principal
        IERC20(tokenAddr).transfer(msg.sender, amount);
        
        // Emite a recompensa de 3,5%
        if (reward > 0) {
            IDLAToken(tokenAddr).mint(msg.sender, reward);
        }

        emit Withdrawn(msg.sender, amount, reward);
    }
}