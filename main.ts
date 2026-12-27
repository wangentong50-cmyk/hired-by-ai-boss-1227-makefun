import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'll tell you when I'm hallucinating before your customers do — and show you the exact prompt that made me do it.";

function validate(text: string): void {
  if (!text.trim()) throw new Error("line must not be blank");
  if (text.length > 200) throw new Error(`line too long: ${text.length} > 200`);
  if (text.includes("\n") || text.includes("\r")) throw new Error("line must be a single line");
  if (text !== text.trim()) throw new Error("line must not have padding");
  if (!/hallucinating/i.test(text)) throw new Error("line must carry a true agent failure detail");
  if (!/customers/i.test(text)) throw new Error("line must name who benefits");
  if (/never sleep|ten times|10x/i.test(text)) throw new Error("no stock agent-selling moves");
}

validate(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
