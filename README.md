# HiddenBuild

HiddenBuild is a premium confidential finance app scaffold for Zama Protocol, starting with a **Private Invoice** flow on **Ethereum Sepolia**.

## What is included

- **Frontend**: Next.js + TypeScript + Tailwind + Wagmi + Viem
- **Contracts**: Hardhat + Solidity + Zama FHEVM scaffold
- **Flow**: Connect wallet → switch to Sepolia → prepare encrypted invoice amount → create private invoice → view status/decrypt later
- **Branding**: Your supplied HiddenBuild logo in a black/red premium interface

## Monorepo structure

```text
hiddenbuild/
├─ frontend/
│  ├─ app/
│  ├─ components/
│  ├─ lib/
│  ├─ public/
│  └─ test/
├─ contracts/
│  ├─ contracts/
│  ├─ scripts/
│  └─ test/
└─ README.md
```

## Quick start

### 1) Frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

### 2) Contracts

Zama’s current setup docs recommend starting from the FHEVM Hardhat template, installing OpenZeppelin confidential contracts, and targeting Ethereum Sepolia for testing. citeturn733117search0turn733117search1turn832156search0

```bash
cd contracts
cp .env.example .env
npm install
npm run compile
npm test
npm run deploy:sepolia
```

## Environment variables

### Frontend

- `NEXT_PUBLIC_SEPOLIA_RPC_URL`
- `NEXT_PUBLIC_HIDDEN_INVOICE_ADDRESS`
- `NEXT_PUBLIC_DEMO_ADMIN_ADDRESS`
- `NEXT_PUBLIC_DEMO_RECIPIENT_ADDRESS`
- `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`

### Contracts

- `SEPOLIA_RPC_URL`
- `PRIVATE_KEY`
- `ETHERSCAN_API_KEY`

## Current gaps to wire next

- Real Relayer SDK encrypted input registration
- Real user decryption request flow
- Contract deployment address back into the frontend env
- Live transaction success/error toasts

## Demo wallets

- Admin: `0xb5c155a187efbb12f981f2b8add638d5fad0b103`
- Recipient: `0x2d208e062fbFe7A1deC16fFb58f62eC4E1c6D893`
