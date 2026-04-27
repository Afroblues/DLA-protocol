import hre from "hardhat";

async function main() {
  const [admin, oracle] = await hre.ethers.getSigners();
  
  // 1. Pegamos o contrato já publicado (substitua pelo endereço após o deploy)
  const nftAddress = "SEU_ENDERECO_AQUI"; 
  const nft = await hre.ethers.getContractAt("DLADocumentNFT", nftAddress);

  console.log("--- Iniciando Simulação de Oráculo DLA ---");

  // 2. Simulamos a captura de um índice (Ex: IGPM de 5.5%)
  const igpmIndex = 550; // Representa 5.5%
  const proposalId = 0;

  console.log(`Buscando índice externo... IGPM detectado: ${igpmIndex / 100}%`);

  // 3. O Oráculo envia o dado para a Blockchain
  const tx = await nft.connect(oracle).updatePriceFromOracle(proposalId, igpmIndex);
  await tx.wait();

  console.log(`Sucesso! Proposta #${proposalId} reajustada on-chain.`);
  
  const updated = await nft.proposals(proposalId);
  console.log(`Novo Valor Ajustado: ${hre.ethers.formatEther(updated.adjustedValue)} DLAT`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});