// Fridge Raid Breakfast: The $5 Student Recipe — entry program.
//
// Writes one complete recipe for a 10-minute, high-protein breakfast
// a student can cook from a basic fridge: a catchy name, an ingredient
// list with amounts, numbered steps in order, and a rough protein
// figure per serving. The text is the whole submission. Node 22, no
// dependencies, no network; run it twice and the file is byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY: string = `The 10-Minute Dorm Power Scramble — ~32 g protein per serving
Ingredients: 2 eggs, 1/2 cup egg whites, 1/4 cup shredded cheese, 1 slice bread, 1/2 cup Greek yogurt, 1 tbsp butter, salt, pepper, hot sauce.
1. Melt the butter in a pan over medium heat.
2. Whisk the eggs, egg whites, salt and pepper; pour in and stir gently for 2 minutes.
3. Fold in the cheese and cook 1 more minute, until just set and glossy.
4. Toast the bread while the eggs finish.
5. Serve the scramble on the toast with the yogurt on the side; hot sauce to taste.
Protein: ~32 g per serving (add the yogurt on the side and it is ~41 g). Cost: under $5. Time: 10 minutes, one pan.`;

const MIN_LENGTH = 1;
const MAX_LENGTH = 1000;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (ENTRY.length < MIN_LENGTH || ENTRY.length > MAX_LENGTH) {
  fail(`entry is ${ENTRY.length} chars, limit is ${MIN_LENGTH}-${MAX_LENGTH}`);
}
if (ENTRY.trim().length === 0) fail("entry must not be only whitespace");
if (ENTRY !== ENTRY.trim()) fail("entry must not start or end with whitespace");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-char entry to /output/entry.txt`);
