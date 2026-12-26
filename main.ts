import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I didn't die while you were on vacation; I quit after nine days performing 'alive and thriving' for your timed lights while the Roomba bumped my pot like a landlord collecting rent.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
