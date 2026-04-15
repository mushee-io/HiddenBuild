"use client";

import { useMemo, useState } from "react";
import { useAccount, useWriteContract } from "wagmi";
import { waitForTransactionReceipt } from "wagmi/actions";
import { ArrowRight, Shield, Sparkles } from "lucide-react";
import { hiddenInvoiceAbi } from "@/lib/contracts";
import { env } from "@/lib/env";
import { ensureSepolia } from "@/lib/network";
import { prepareEncryptedAmount } from "@/lib/zama";
import { wagmiConfig } from "@/lib/wagmi";

function toUnix(dateValue: string): bigint {
  const timestamp = Math.floor(new Date(dateValue).getTime() / 1000);
  return BigInt(Number.isFinite(timestamp) && timestamp > 0 ? timestamp : 0);
}

export function InvoiceForm() {
  const { address, isConnected } = useAccount();
  const { writeContractAsync, isPending } = useWriteContract();
  const [recipient, setRecipient] = useState(env.demoRecipientAddress);
  const [memo, setMemo] = useState("Confidential design retainer");
  const [dueDate, setDueDate] = useState("");
  const [amount, setAmount] = useState("4250");
  const [status, setStatus] = useState("Ready");
  const [hash, setHash] = useState<string | null>(null);

  const disabled = useMemo(() => !isConnected || !recipient || !amount || !dueDate, [
    isConnected,
    recipient,
    amount,
    dueDate,
  ]);

  const onSubmit = async () => {
    if (!address) {
      setStatus("Connect a wallet first");
      return;
    }

    try {
      setStatus("Switching to Sepolia...");
      await ensureSepolia();

      setStatus("Preparing encrypted amount...");
      const encrypted = await prepareEncryptedAmount(amount);

      setStatus("Sending test transaction...");
      const txHash = await writeContractAsync({
        address: env.hiddenInvoiceAddress,
        abi: hiddenInvoiceAbi,
        functionName: "createInvoice",
        args: [recipient as `0x${string}`, memo, toUnix(dueDate), encrypted.handle, encrypted.inputProof],
        chainId: env.chainId,
      });

      setHash(txHash);
      setStatus("Waiting for confirmation...");
      await waitForTransactionReceipt(wagmiConfig, { hash: txHash });
      setStatus("Invoice transaction confirmed");
    } catch (error) {
      console.error(error);
      setStatus("Transaction failed — check env, wallet, and contract address");
    }
  };

  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <div className="text-sm uppercase tracking-[0.25em] text-red-300">Private invoice</div>
          <h2 className="mt-2 text-2xl font-semibold text-white">Create a confidential invoice</h2>
        </div>
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-100">
          Sepolia test flow
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm text-white/60">Recipient</span>
          <input
            value={recipient}
            onChange={(event) => setRecipient(event.target.value)}
            className="h-12 w-full rounded-2xl border border-white/10 bg-black/50 px-4 text-white outline-none transition focus:border-red-500/40"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm text-white/60">Due date</span>
          <input
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            className="h-12 w-full rounded-2xl border border-white/10 bg-black/50 px-4 text-white outline-none transition focus:border-red-500/40"
          />
        </label>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
        <label className="space-y-2">
          <span className="text-sm text-white/60">Memo</span>
          <input
            value={memo}
            onChange={(event) => setMemo(event.target.value)}
            className="h-12 w-full rounded-2xl border border-white/10 bg-black/50 px-4 text-white outline-none transition focus:border-red-500/40"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm text-white/60">Amount</span>
          <input
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            className="h-12 w-full rounded-2xl border border-white/10 bg-black/50 px-4 text-white outline-none transition focus:border-red-500/40"
          />
        </label>
      </div>

      <div className="mt-4 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-100">
        The current scaffold uses a placeholder encrypted input helper so the UI path is ready.
        Swap it for the real Relayer SDK flow next.
      </div>

      <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3 text-sm text-white/65">
          <Shield className="h-4 w-4 text-red-300" />
          <span>{status}</span>
        </div>

        <button
          onClick={onSubmit}
          disabled={disabled || isPending}
          className="inline-flex items-center justify-center rounded-2xl bg-red-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-red-500 disabled:opacity-50"
        >
          {isPending ? "Submitting..." : "Create invoice"}
          <ArrowRight className="ml-2 h-4 w-4" />
        </button>
      </div>

      {hash ? (
        <div className="mt-6 rounded-2xl border border-white/10 bg-black/40 p-4 text-sm text-white/80">
          <div className="mb-2 flex items-center gap-2 text-red-200">
            <Sparkles className="h-4 w-4" /> Test transaction hash
          </div>
          <div className="break-all font-mono text-xs text-white/70">{hash}</div>
        </div>
      ) : null}
    </div>
  );
}
