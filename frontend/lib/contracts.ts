export const hiddenInvoiceAbi = [
  {
    inputs: [
      { name: "recipient", type: "address" },
      { name: "memo", type: "string" },
      { name: "dueDate", type: "uint64" },
      { name: "encryptedAmount", type: "bytes32" },
      { name: "inputProof", type: "bytes" }
    ],
    name: "createInvoice",
    outputs: [{ name: "invoiceId", type: "uint256" }],
    stateMutability: "nonpayable",
    type: "function"
  },
  {
    inputs: [{ name: "invoiceId", type: "uint256" }],
    name: "invoiceMeta",
    outputs: [
      { name: "issuer", type: "address" },
      { name: "recipient", type: "address" },
      { name: "memo", type: "string" },
      { name: "dueDate", type: "uint64" },
      { name: "paid", type: "bool" }
    ],
    stateMutability: "view",
    type: "function"
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, name: "invoiceId", type: "uint256" },
      { indexed: true, name: "issuer", type: "address" },
      { indexed: true, name: "recipient", type: "address" },
      { indexed: false, name: "memo", type: "string" },
      { indexed: false, name: "dueDate", type: "uint64" }
    ],
    name: "InvoiceCreated",
    type: "event"
  }
] as const;
