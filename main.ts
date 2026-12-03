// Adulthood, Reviewed in One Sentence — a one-star store review of being an
// adult: no instructions came with it, nothing can be sent back, and the
// thrills now arrive in the cleaning aisle. One sentence, 22 words.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "One star: no manual, no returns, no refunds — just monthly bills, a sore back, and genuine excitement over a new sponge.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
console.log(review);
