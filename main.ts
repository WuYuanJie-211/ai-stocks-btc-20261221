import { writeFileSync, chmodSync } from "node:fs";

const line = "Bitcoin wins easily: a $2 trillion US deficit and $1 trillion interest bill force liquidity into hard assets, while AI multiples choke on the yields that debt creates.";

if ([...line].length > 180) {
  throw new Error("entry line exceeds 180 characters");
}

writeFileSync("/output/entry.txt", line + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
