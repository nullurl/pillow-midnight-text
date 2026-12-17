// Your Pillow Texts You at Midnight: one funny line, at most 140 characters, ending with a period.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const text =
  "It's midnight, your head is heavy with worries, and honestly, I have been carrying this relationship all night.";

if (!text.trim() || text.length > 140 || text.includes("\n")) {
  throw new Error(`text must be one line of 1-140 characters, got ${text.length}`);
}
if (!text.endsWith(".")) {
  throw new Error("text must end with a period");
}
if (!/midnight/i.test(text)) {
  throw new Error("text must be a midnight message");
}

let target = "/output/entry.txt";
try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, text + "\n", "utf8");
} catch {
  target = "./output/entry.txt";
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, text + "\n", "utf8");
}
console.log(text);
