export const env = {
  chainId: Number(process.env.NEXT_PUBLIC_CHAIN_ID ?? 11155111),
  sepoliaRpcUrl:
    process.env.NEXT_PUBLIC_SEPOLIA_RPC_URL ??
    "https://sepolia.example-rpc.io/v3/replace-me",
  hiddenInvoiceAddress:
    (process.env.NEXT_PUBLIC_HIDDEN_INVOICE_ADDRESS ??
      "0x0000000000000000000000000000000000000000") as `0x${string}`,
  demoAdminAddress:
    process.env.NEXT_PUBLIC_DEMO_ADMIN_ADDRESS ??
    "0xb5c155a187efbb12f981f2b8add638d5fad0b103",
  demoRecipientAddress:
    process.env.NEXT_PUBLIC_DEMO_RECIPIENT_ADDRESS ??
    "0x2d208e062fbFe7A1deC16fFb58f62eC4E1c6D893",
  walletConnectProjectId:
    process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID ?? "",
};
