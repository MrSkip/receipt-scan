import { describe, expect, it } from "vitest";
import { parseReceipt } from "./parse.js";

describe("parseReceipt", () => {
  it("reads a German receipt", () => {
    const r = parseReceipt("REWE Markt\n12.11.2026\nSUMME 23,47");
    expect(r).toEqual({ merchant: "REWE Markt", date: "2026-11-12", total: 23.47, currency: "EUR" });
  });
});
