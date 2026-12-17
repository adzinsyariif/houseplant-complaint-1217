// The houseplant finally breaks its silence after a week of neglect.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "hey. it's been a week without water. even the plastic plant is asking if i'm okay";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
