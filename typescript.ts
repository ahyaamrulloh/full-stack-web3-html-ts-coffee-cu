import {
  createWalletClient,
  custom,
  createPublicClient,
  parseEther,
  formatEther,
  WalletClient,
  PublicClient,
  Address,
  Chain,
} from "viem";
import { sepolia } from "viem/chains";
import { contractAddress, abi } from "./constants-ts.ts";

// Type assertions for DOM elements
const connectButton = document.getElementById(
  "connectButton"
) as HTMLButtonElement;
const fundButton = document.getElementById("fundButton") as HTMLButtonElement;
const ethAmountInput = document.getElementById("ethAmount") as HTMLInputElement;
const getBalanceButton = document.getElementById(
  "balanceButton"
) as HTMLButtonElement;
const withdrawButton = document.getElementById(
  "withdrawButton"
) as HTMLButtonElement;

console.log("Hello from TypeScript!");

// Extend Window interface to include ethereum
declare global {
  interface Window {
    ethereum?: any;
  }
}

/* State Variable for create client */
let walletClient: WalletClient = createWalletClient({
  transport: custom(window.ethereum),
});

let publicClient: PublicClient = createPublicClient({
  transport: custom(window.ethereum),
});

async function connect(): Promise<void> {
  if (typeof window.ethereum !== "undefined") {
    await walletClient.requestAddresses();
    console.log("Hi!");
    connectButton.innerHTML = "Connected";
  } else {
    alert("Please install metamask!");
  }
}

async function withdraw(): Promise<void> {
  console.log("Withdrawing funds...");
  if (typeof window.ethereum !== "undefined") {
    const [connectedAccount] = await walletClient.requestAddresses();
    const { request } = await publicClient.simulateContract({
      address: contractAddress as Address,
      abi: abi,
      functionName: "cheperWithdraw",
      account: connectedAccount,
      chain: sepolia as Chain,
    });
    const hash = await walletClient.writeContract(request);
    console.log(`Transaction hash: ${hash}`);
  } else {
    alert("Please install metamask!");
  }
}

async function fund(): Promise<void> {
  const ethAmount: string = ethAmountInput.value;
  console.log(`Funding with ${ethAmount} ETH`);

  if (typeof window.ethereum !== "undefined") {
    const [connectedAccount] = await walletClient.requestAddresses();
    const { request } = await publicClient.simulateContract({
      address: contractAddress as Address,
      abi: abi,
      functionName: "fund",
      account: connectedAccount,
      chain: sepolia as Chain,
      value: parseEther(ethAmount),
    });
    const hash = await walletClient.writeContract(request);
    console.log(`Transaction hash: ${hash}`);
  } else {
    alert("Please install metamask!");
  }
}

async function getBalance(): Promise<void> {
  if (typeof window.ethereum !== "undefined") {
    const balance = await publicClient.getBalance({
      address: contractAddress as Address,
    });
    console.log(formatEther(balance));
  }
}

fundButton.onclick = fund;
connectButton.onclick = connect;
getBalanceButton.onclick = getBalance;
withdrawButton.onclick = withdraw;
