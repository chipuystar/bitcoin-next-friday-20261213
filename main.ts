import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "BTC $46,850 on Friday Dec 18: spot-ETF flows flipped to outflows after the Fed's Dec 9 hike, and thin year-end liquidity caps any relief bounce.";

// Gate check before writing: one exact dollar figure, a dated Friday,
// a single line, and 1-160 characters (the sealed scorer's limits).
const dollarFigures = line.match(/\$\d{1,3}(,\d{3})+/g) ?? [];
const problems: string[] = [];
if (line.length < 1 || line.length > 160) problems.push(`length ${line.length}`);
if (line.includes("\n")) problems.push("not one line");
if (dollarFigures.length !== 1) problems.push(`${dollarFigures.length} dollar figures`);
if (!/Friday Dec 18/.test(line)) problems.push("missing dated Friday");
if (problems.length > 0) {
  console.error(`entry rejected: ${problems.join(", ")}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
