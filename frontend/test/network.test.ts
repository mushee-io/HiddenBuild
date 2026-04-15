import { describe, expect, it } from "vitest";
import { isSupportedChain, SEPOLIA_CHAIN_ID } from "@/lib/network";

describe("network helpers", () => {
  it("accepts Sepolia", () => {
    expect(isSupportedChain(SEPOLIA_CHAIN_ID)).toBe(true);
  });

  it("rejects unsupported chains", () => {
    expect(isSupportedChain(1)).toBe(false);
    expect(isSupportedChain(8453)).toBe(false);
    expect(isSupportedChain(null)).toBe(false);
  });
});
