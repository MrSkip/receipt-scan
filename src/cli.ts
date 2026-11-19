import { readFileSync } from "node:fs";
import { parseReceipt } from "./parse.js";

console.log("merchant,date,total,currency");
for (const file of process.argv.slice(2)) {
  const r = parseReceipt(readFileSync(file, "utf8"));
  if (r) console.log([r.merchant, r.date, r.total.toFixed(2), r.currency].join(","));
  else console.error(`skipped ${file}`);
}
