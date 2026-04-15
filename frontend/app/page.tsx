import { ArrowRight, EyeOff, Receipt, Shield, Wallet } from "lucide-react";
import { Logo } from "@/components/logo";
import { ConnectButton } from "@/components/connect-button";
import { InvoiceForm } from "@/components/invoice-form";
import { env } from "@/lib/env";

const activity = [
  {
    label: "Demo admin",
    value: env.demoAdminAddress,
  },
  {
    label: "Demo recipient",
    value: env.demoRecipientAddress,
  },
  {
    label: "Host chain",
    value: "Sepolia",
  },
];

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-hb-black">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute inset-x-0 top-[-18rem] mx-auto h-[28rem] w-[28rem] rounded-full bg-red-600/20 blur-3xl" />
      <div className="absolute right-[-8rem] top-40 h-[22rem] w-[22rem] rounded-full bg-red-700/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <header className="flex items-center justify-between rounded-[1.75rem] border border-white/10 bg-white/[0.03] px-5 py-4 backdrop-blur-xl">
          <div className="flex items-center gap-4">
            <Logo />
            <div>
              <div className="text-sm uppercase tracking-[0.3em] text-white/45">HiddenBuild</div>
              <div className="text-sm text-white/60">Private invoice flow on Zama / Sepolia</div>
            </div>
          </div>
          <ConnectButton />
        </header>

        <section className="grid gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <div className="inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs uppercase tracking-[0.28em] text-red-200">
              YC-grade private finance UI
            </div>
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Create invoices onchain
              <span className="block bg-gradient-to-r from-red-300 via-white to-red-400 bg-clip-text text-transparent">
                without exposing the amount.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">
              HiddenBuild is a premium confidential finance scaffold focused on one sharp flow first:
              private invoice creation, Sepolia wallet switching, and a ready-to-wire path for encrypted
              inputs and later user decryption.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#invoice"
                className="inline-flex items-center justify-center rounded-2xl bg-red-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-red-500"
              >
                Open invoice flow
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
              <a
                href="#status"
                className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm text-white transition hover:bg-white/[0.08]"
              >
                View test setup
              </a>
            </div>

            <div id="status" className="mt-10 grid gap-4 sm:grid-cols-3">
              {activity.map((item) => (
                <div key={item.label} className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl">
                  <div className="text-sm text-white/50">{item.label}</div>
                  <div className="mt-3 break-all text-sm text-white">{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-5 shadow-glow backdrop-blur-xl">
            <div className="mb-4 flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 px-4 py-3">
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-white/40">Preview</div>
                <div className="mt-1 text-base font-medium text-white">Core finance workspace</div>
              </div>
              <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-1 text-xs text-red-100">
                Live style system
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-[1.5rem] border border-white/10 bg-black/40 p-5">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10 text-red-200">
                  <Receipt className="h-5 w-5" />
                </div>
                <div className="text-lg font-medium text-white">Private invoice</div>
                <div className="mt-2 text-sm leading-7 text-white/60">
                  Create an invoice with an encrypted amount and keep the workflow public while the value stays private.
                </div>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-black/40 p-5">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10 text-red-200">
                  <EyeOff className="h-5 w-5" />
                </div>
                <div className="text-lg font-medium text-white">Selective visibility</div>
                <div className="mt-2 text-sm leading-7 text-white/60">
                  The scaffold is laid out for issuer and recipient access today, with room for auditor-specific decryption next.
                </div>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-black/40 p-5">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10 text-red-200">
                  <Wallet className="h-5 w-5" />
                </div>
                <div className="text-lg font-medium text-white">Sepolia-first</div>
                <div className="mt-2 text-sm leading-7 text-white/60">
                  Wallet connect and chain switching are shaped for Sepolia, matching Zama’s recommended testnet flow. citeturn733117search1turn832156search1
                </div>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-black/40 p-5">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10 text-red-200">
                  <Shield className="h-5 w-5" />
                </div>
                <div className="text-lg font-medium text-white">Ready for Relayer SDK</div>
                <div className="mt-2 text-sm leading-7 text-white/60">
                  The UI is scaffolded around encrypted inputs and user decryption, which is the wallet integration pattern Zama documents for ERC-7984 flows. citeturn733117search1turn832156search1turn679475search1
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="invoice" className="pb-16">
          <InvoiceForm />
        </section>
      </div>
    </main>
  );
}
