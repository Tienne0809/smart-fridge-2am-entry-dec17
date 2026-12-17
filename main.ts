import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Family, fourth 2 AM opening — at this point I'm not a fridge, I'm a nightclub with one regular and no cover charge.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
