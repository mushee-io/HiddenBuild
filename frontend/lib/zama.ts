export type PreparedEncryptedInput = {
  handle: `0x${string}`;
  inputProof: `0x${string}`;
};

/**
 * Placeholder to keep the UI wiring moving.
 * Swap this stub for the real @zama-fhe/relayer-sdk flow when you are ready.
 */
export async function prepareEncryptedAmount(_amount: string): Promise<PreparedEncryptedInput> {
  return {
    handle: "0x0000000000000000000000000000000000000000000000000000000000000001",
    inputProof: "0x1234",
  };
}
