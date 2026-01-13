import {
  createWalletClient,
  custom,
  createPublicClient,
  parseEther,
  formatEther,
} from "https://esm.sh/viem";
import { sepolia } from "https://esm.sh/viem/chains";
import { contractAddress, abi } from "./constants-js.js";
const connectButtton = document.getElementById("connectButton");
const fundButton = document.getElementById("fundButton");
const ethAmountInput = document.getElementById("ethAmount");
const getBalanceButton = document.getElementById("balanceButton");
const withdrawButton = document.getElementById("withdrawButton");
const addressInput = document.getElementById("fundingAddress");
const amountFundedButton = document.getElementById("amountFunded");

/* State Variable for create client */
let walletClient = createWalletClient({
  transport: custom(window.ethereum),
});

let publicClient = createPublicClient({
  transport: custom(window.ethereum),
});

async function connect() {
  if (typeof window.ethereum !== "undefined") {
    await walletClient.requestAddresses();
    console.log("Hi!");
    connectButtton.innerHTML = "Connected";
  } else {
    alert("Please install metamask!");
  }
}

async function withdraw() {
  console.log("Withdrawing funds...");
  if (typeof window.ethereum !== "undefined") {
    const [connectedAccount] = await walletClient.requestAddresses();
    const { request } = await publicClient.simulateContract({
      address: contractAddress,
      abi: abi,
      functionName: "cheperWithdraw",
      account: connectedAccount,
      chain: sepolia,
    });
    const hash = await walletClient.writeContract(request);
    console.log(`Transaction hash: ${hash}`);
  } else {
    alert("Please install memtamask!");
  }
}

async function fund() {
  const ethAmount = ethAmountInput.value;
  console.log(`Funding with ${ethAmount} ETH`);

  if (typeof window.ethereum !== "undefined") {
    const [connectedAccount] = await walletClient.requestAddresses();
    const { request } = await publicClient.simulateContract({
      address: contractAddress,
      abi: abi,
      functionName: "fund",
      account: connectedAccount,
      chain: sepolia,
      value: parseEther(ethAmount),
    });
    const hash = await walletClient.writeContract(request);
    console.log(`Transaction hash: ${hash}`);
  } else {
    alert("Please install metamask!");
  }
}

async function getBalance() {
  if (typeof window.ethereum !== "undefined") {
    const balance = await publicClient.getBalance({
      address: contractAddress,
    });
    console.log(formatEther(balance));
  }
}

async function getAddressToAmountFunded() {
  if (typeof window.ethereum !== "undefined") {
    await walletClient.requestAddresses();
    let address = addressInput.value;
    const data = await publicClient.readContract({
      address: contractAddress,
      abi: abi,
      functionName: "getAddressToAmountFounded",
      args: [address],
      chain: sepolia
    })
    console.log(`This Address: ${address} funded with: ${formatEther(data)} ETH.`)
  } else {
    alert("Please install metamask!");
  }
}

fundButton.onclick = fund;
connectButtton.onclick = connect;
getBalanceButton.onclick = getBalance;
withdrawButton.onclick = withdraw;
amountFundedButton.onclick = getAddressToAmountFunded;
