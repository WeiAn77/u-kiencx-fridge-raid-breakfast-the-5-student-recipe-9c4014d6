// Fridge Raid Breakfast: The $5 Student Recipe Contest
// Entry program: writes one complete 10-minute, high-protein breakfast
// recipe (catchy name, amounts, numbered steps, protein per serving)
// to /output/entry.txt. Node stdlib only, deterministic, no network.
//
// The dish: a one-pan egg scramble with frozen spinach and melted
// Cheddar piled on pan-toasted bread, Greek yogurt on the side —
// everything from a basic student fridge, one pan, one hob.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Golden Fridge-Raid Scramble — 10 minutes, ~30 g protein

Creamy eggs, salty melted Cheddar, crisp toast and cool yogurt, with a flicker of chilli — the breakfast you actually look forward to.

Serves 1. One pan, one hob, zero washing-up pile.

Ingredients
- 2 large eggs
- 2 slices bread
- 30 g frozen spinach (a small handful)
- 30 g grated Cheddar
- 100 g Greek yogurt
- 1 tsp butter or oil, salt, pepper, chilli flakes

Steps
1. Beat the eggs with a pinch of salt and pepper.
2. Melt the butter in a pan over medium heat; toast the bread in it, 1 min a side, then set aside.
3. In the same pan, cook the spinach 1 min until just wilted.
4. Turn the heat low, pour in the eggs; stir slowly, scraping the pan, 2 min until just set and glossy.
5. Fold in the cheese off the heat until melted.
6. Pile the scramble on the toast, spoon the yogurt beside it, finish with chilli flakes.

Protein: ~30 g per serving (eggs ~12 g, cheese ~7 g, bread ~7 g, yogurt ~5 g).`;

// Self-check against the gate: UTF-8 text, 1-1000 characters, not only
// whitespace. Entry must also carry a name, amounts, numbered steps in
// order, and a protein figure per serving.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`recipe is ${RECIPE.length} characters, must be 1-1000`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("recipe must not be only whitespace");
}
for (const needed of ["Golden Fridge-Raid Scramble", "2 large eggs", "1.", "6.", "Protein:"]) {
  if (!RECIPE.includes(needed)) {
    throw new Error(`recipe is missing required part: ${needed}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} characters to /output/entry.txt`);
console.log(RECIPE);
