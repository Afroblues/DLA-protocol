import hre from "hardhat";

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  console.log("--- INICIANDO DEPLOY DO PROTOCOLO DLA ---");
  console.log("Conta utilizadora:", deployer.address);

  // 1. Deploy DLAAccess
  const DLAAccess = await hre.ethers.getContractFactory("DLAAccess");
  const access = await DLAAccess.deploy(deployer.address);
  await access.waitForDeployment();
  const accessAddress = await access.getAddress();
  console.log("1. DLAAccess implantado em:", accessAddress);

  // 2. Deploy DLAToken
  const initialSupply = hre.ethers.parseEther("1000000");
  const DLAToken = await hre.ethers.getContractFactory("DLAToken");
  const token = await DLAToken.deploy(accessAddress, initialSupply);
  await token.waitForDeployment();
  const tokenAddress = await token.getAddress();
  console.log("2. DLAToken implantado em:", tokenAddress);

  // 3. Deploy DLANFT
  const DLANFT = await hre.ethers.getContractFactory("DLANFT");
  const nft = await DLANFT.deploy(accessAddress);
  await nft.waitForDeployment();
  const nftAddress = await nft.getAddress();
  console.log("3. DLANFT implantado em:", nftAddress);

  // 4. Deploy DLAOracle (Índice 1035 = 3,5%)
  const DLAOracle = await hre.ethers.getContractFactory("DLAOracle");
  const oracle = await DLAOracle.deploy(accessAddress, 1035);
  await oracle.waitForDeployment();
  const oracleAddress = await oracle.getAddress();
  console.log("4. DLAOracle implantado em:", oracleAddress);

  // 5. Deploy DLAStaking
  const DLAStaking = await hre.ethers.getContractFactory("DLAStaking");
  const staking = await DLAStaking.deploy(accessAddress);
  await staking.waitForDeployment();
  const stakingAddress = await staking.getAddress();
  console.log("5. DLAStaking implantado em:", stakingAddress);

  // 6. Deploy DLAGovernance
  const DLAGovernance = await hre.ethers.getContractFactory("DLAGovernance");
  const governance = await DLAGovernance.deploy(accessAddress);
  await governance.waitForDeployment();
  const governanceAddress = await governance.getAddress();
  console.log("6. DLAGovernance implantado em:", governanceAddress);

  // --- CONFIGURAÇÃO DE VINCULAÇÃO ---
  console.log("\n--- CONFIGURANDO VINCULAÇÕES NO REGISTRY ---");
  await access.setTokenContract(tokenAddress);
  await access.setNFTContract(nftAddress);
  await access.setStakingContract(stakingAddress);
  await access.setOracleContract(oracleAddress);
  await access.setGovernanceContract(governanceAddress);

  // --- CONFIGURAÇÃO DE PERMISSÕES ---
  console.log("\n--- CONFIGURANDO PERMISSÕES DE ACESSO ---");
  const MINTER_ROLE = hre.ethers.id("MINTER_ROLE");
  const FISCAL_ROLE = hre.ethers.id("FISCAL_ROLE");
  const OPERATOR_ROLE = hre.ethers.id("OPERATOR_ROLE");

  await access.grantRole(MINTER_ROLE, stakingAddress);
  await access.grantRole(FISCAL_ROLE, deployer.address);
  await access.grantRole(OPERATOR_ROLE, deployer.address);

  console.log("Permissões configuradas!");
  console.log("\n--- PROTOCOLO DLA TOTALMENTE OPERACIONAL ---");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});