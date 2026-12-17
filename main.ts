import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "1) Off heat now; set pot in 1 inch cold water 2 minutes, lid on, so steam stops carrying smoke up. 2) Spoon only the top two-thirds into a bowl, never scraping or stirring; stop 1 cm above the dark layer. 3) Lay a damp towel over bowl 5 minutes, then fluff gently with a fork.";

if (entry.length < 1 || entry.length > 280) throw new Error(`bad length ${entry.length}`);
for (const step of ["1)", "2)", "3)"]) {
  if (!entry.includes(step)) throw new Error(`missing step ${step}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(entry);
