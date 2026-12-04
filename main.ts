import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Known issue: weather still auto-updates without asking and reboots mid-commute; workaround: layers, and act like you planned it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
