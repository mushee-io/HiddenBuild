export const SEPOLIA_CHAIN_ID = 11155111;
export const SEPOLIA_CHAIN_HEX = "0xaa36a7";

export function isSupportedChain(chainId?: number | null): boolean {
  return chainId === SEPOLIA_CHAIN_ID;
}

export async function ensureSepolia(): Promise<void> {
  if (typeof window === "undefined" || !(window as any).ethereum) {
    throw new Error("Wallet provider not found");
  }

  const ethereum = (window as any).ethereum;
  const currentChain = await ethereum.request({ method: "eth_chainId" });

  if (currentChain === SEPOLIA_CHAIN_HEX) {
    return;
  }

  await ethereum.request({
    method: "wallet_switchEthereumChain",
    params: [{ chainId: SEPOLIA_CHAIN_HEX }],
  });
}
