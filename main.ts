// A Dog's One-Line Yelp Review.
// Deterministic: no network, no clock, no randomness.
// Writes one line to /output/entry.txt.
//
// Why this line: pure dog logic from start to finish. The vacuum is judged
// on the only metric a dog cares about — it steals the crumbs, the dog's
// food, and then hunts the dog itself. The humans' betrayal (standing and
// watching) is the real grievance. And the closer lands because it is
// exactly how Yelp works: one star, "would not recommend", and then the
// dog does the exact same thing again tomorrow.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "One star for the vacuum: it eats my crumbs, chases me under the couch, and my humans just stand there watching. Would not recommend. Will bark again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
