"use client";

import { useAccount, useConnect, useDisconnect } from "wagmi";
import { ensureSepolia } from "@/lib/network";

export function ConnectButton() {
  const { address, isConnected } = useAccount();
  const { connectors, connectAsync, isPending } = useConnect();
  const { disconnect } = useDisconnect();

  const onConnect = async () => {
    const connector = connectors[0];
    if (!connector) {
      return;
    }
    await connectAsync({ connector });
    await ensureSepolia();
  };

  if (isConnected && address) {
    return (
      <button
        onClick={() => disconnect()}
        className="rounded-2xl border border-white/15 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10"
      >
        {`${address.slice(0, 6)}...${address.slice(-4)}`}
      </button>
    );
  }

  return (
    <button
      onClick={onConnect}
      disabled={isPending}
      className="rounded-2xl bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-500 disabled:opacity-60"
    >
      {isPending ? "Connecting..." : "Connect wallet"}
    </button>
  );
}
