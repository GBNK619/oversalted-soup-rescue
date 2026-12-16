// oversalted-soup-rescue: writes the rescue plan to entry.txt.
// Output directory comes from MAKEFUN_OUTPUT_DIR, defaulting to /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines = [
  "1. Ladle out 2 cups of soup and set aside; top up with 2 cups hot water.",
  "2. Stir in 1 teaspoon sugar and 2 tablespoons lemon juice or vinegar; simmer 5 minutes.",
  "3. Add 2 peeled potatoes in chunks and a handful of rice; simmer 10 minutes, then lift the potatoes out.",
  "4. Stir in 200 ml milk or cream and 1 tablespoon butter; taste.",
  "5. If still salty, add back reserved soup a little at a time until balanced; serve with plain bread.",
  "Why it works: dilution and bland starch cut the salt in every spoonful, while acid and fat make the rest taste seasoned, not salty.",
];

const text = lines.join("\n");

if (text.length === 0 || text.length > 780) {
  throw new Error(`Entry text must be 1-780 characters, got ${text.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
