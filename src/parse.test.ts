import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseReceipt } from "./parse.js";

describe("parseReceipt", () => {
  it("reads a German receipt", () => {
    const r = parseReceipt("REWE Markt\n12.11.2026\nSUMME 23,47");
    expect(r).toEqual({ merchant: "REWE Markt", date: "2026-11-12", total: 23.47, currency: "EUR" });
  });

  it("reads a total with the currency in front of it", () => {
    const r = parseReceipt(readFileSync("examples/dm-2026-11-03.txt", "utf8"));
    expect(r).toMatchObject({ merchant: "dm-drogerie markt", date: "2026-11-03", total: 6.35 });
  });
});
