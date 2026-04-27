"use client";
import { useState } from 'react';
import { ethers } from 'ethers';
import TokenABI from './abis/DLAToken.json';
import StakingABI from './abis/DLAStaking.json';

export default function Home() {
  const [account, setAccount] = useState("");
  const [status, setStatus] = useState("Aguardando conexão...");

  const tokenAddress = "0xf7b9e2dacb5EC090C6ea2832760d7C2ECc6231A3";
  const stakingAddress = "0x1cA1Ffbf89dBA93FFda1CF61AA4Aa15ae8090b61";

  async function connect() {
    if (typeof window.ethereum !== "undefined") {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const addr = await signer.getAddress();
      setAccount(addr);
      setStatus("Conectado à Sepolia!");
    } else {
      alert("Instale a MetaMask!");
    }
  }

  async function handleStake() {
    try {
      setStatus("Processando Aprovação...");
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      
      const tokenContract = new ethers.Contract(tokenAddress, TokenABI.abi, signer);
      const stakingContract = new ethers.Contract(stakingAddress, StakingABI.abi, signer);

      const amount = ethers.parseEther("100"); // 100 Tokens

      // 1. Approve
      const approveTx = await tokenContract.approve(stakingAddress, amount);
      await approveTx.wait();
      
      setStatus("Aprovação OK! Fazendo Stake...");

      // 2. Stake
      const stakeTx = await stakingContract.stake(amount);
      await stakeTx.wait();
      
      setStatus("Stake de 100 DLA realizado com sucesso!");
    } catch (err) {
      console.error(err);
      setStatus("Erro na operação. Verifique o console.");
    }
  }

  async function handleWithdraw() {
    try {
      setStatus("Processando Saque...");
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const stakingContract = new ethers.Contract(stakingAddress, StakingABI.abi, signer);

      const tx = await stakingContract.withdraw();
      await tx.wait();
      
      setStatus("Saque concluído! Você recebeu seu lucro de 3.5%.");
    } catch (err) {
      console.error(err);
      setStatus("Erro no saque. Você tem saldo em stake?");
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6">
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl w-full max-w-md">
        <h1 className="text-2xl font-black text-center mb-2 text-blue-500">DLA PROTOCOL</h1>
        <p className="text-slate-500 text-center text-sm mb-8">Logística Descentralizada</p>

        {!account ? (
          <button onClick={connect} className="w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-2xl font-bold transition-all">
            Conectar MetaMask
          </button>
        ) : (
          <div className="space-y-6">
            <div className="bg-slate-800 p-4 rounded-xl text-center border border-slate-700">
              <p className="text-xs text-slate-400 uppercase">Sua Carteira</p>
              <p className="text-sm font-mono text-blue-300">{account.substring(0,6)}...{account.substring(38)}</p>
            </div>

            <div className="space-y-3">
              <button onClick={handleStake} className="w-full bg-emerald-600 hover:bg-emerald-500 py-4 rounded-2xl font-bold transition-all">
                Stake 100 DLA
              </button>
              <button onClick={handleWithdraw} className="w-full bg-slate-700 hover:bg-slate-600 py-4 rounded-2xl font-bold transition-all">
                Withdraw (3.5% Lucro)
              </button>
            </div>
            
            <p className="text-center text-xs text-slate-400 italic mt-4">{status}</p>
          </div>
        )}
      </div>
    </main>
  );
}