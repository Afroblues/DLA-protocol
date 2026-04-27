import "@nomicfoundation/hardhat-ethers";
import "@nomicfoundation/hardhat-verify";

export default {
  solidity: {
    version: "0.8.28",
    settings: { evmVersion: "cancun" },
  },
  networks: {
    sepolia: {
      url: "https://eth-sepolia.g.alchemy.com/v2/NqodR0xQwMssQ6y4Lhfxf",
      accounts: ["0x8ac4982789cdc97650d2995b1e2a8f8c60778b9a3f17a88e6daed4b6802def4f"],
      chainId: 11155111,
    }
  },
  etherscan: {
    apiKey: "23VCUY68WP6NJ9684YR19VSH24DNYHWWSJ"
  }
};