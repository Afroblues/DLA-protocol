# Protocolo DLA: Decentralized Logistics Assets 🚚🔗

O **Protocolo DLA** é um MVP funcional de um ecossistema Web3 voltado para a logística internacional. Ele permite a tokenização de ativos, staking com rendimentos corrigidos por oráculo e governança descentralizada.

## 🚀 Funcionalidades
- **DLAToken (ERC-20):** Moeda utilitária para operações e recompensas.
- **DLANFT (ERC-721):** Digitalização de documentos logísticos (Bill of Lading).
- **DLAStaking:** Bloqueio de ativos com rendimento de 3.5% (simulado via Oráculo).
- **DLAOracle:** Consumo de dados externos para correção de valores.
- **DLAGovernance:** Sistema de votação para parâmetros do protocolo.

## 🛠️ Tecnologias Utilizadas
- **Solidity ^0.8.20** & **OpenZeppelin**
- **Hardhat** (Desenvolvimento e Testes)
- **Next.js** & **Tailwind CSS** (Frontend)
- **Ethers.js** (Integração Blockchain)
- **Metamask** (Wallet)

## 📋 Endereços dos Contratos (Sepolia Testnet)
- **DLAAccess:** `0xD0bcB8472779AbEeA908f8d7758507538E4b2d6B`
- **DLAToken:** `0xf7b9e2dacb5EC090C6ea2832760d7C2ECc6231A3`
- **DLAStaking:** `0x1cA1Ffbf89dBA93FFda1CF61AA4Aa15ae8090b61`
- **DLAOracle:** `0x52B3Cc466C6770421391aAE7E359838F95da7FC8`

## 🛡️ Auditoria e Segurança
O protocolo utiliza:
- **ReentrancyGuard** em funções de saque.
- **AccessControl (RBAC)** para gestão de permissões.
- Testes automatizados via **Hardhat**.

## 💻 Como Executar
1. Clone o repositório: `git clone https://github.com/seu-usuario/dla-protocol`
2. Instale as dependências: `npm install`
3. Inicie o frontend: `npm run dev`
4. Acesse `http://localhost:3000` com a MetaMask na rede Sepolia.