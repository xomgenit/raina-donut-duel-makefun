import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Brown-Butter Brioche Donuts with Coffee-Palm Sugar Glaze (makes 12)
Dough: 500g bread flour, 60g sugar, 7g instant yeast, 8g fine salt, 240ml warm milk (40°C), 2 eggs plus 1 yolk, 80g butter browned then cooled until soft, 1 tsp vanilla.
Glaze: 200g icing sugar, 60g palm sugar, 45ml hot strong coffee, 30g melted brown butter, pinch of salt.
1. Whisk flour, sugar, yeast, salt. Add milk, eggs, vanilla; knead 5 min. Add butter in 3 parts; knead 8-10 min until smooth, elastic, slightly sticky.
2. Cover; proof 60-75 min until doubled. Roll 1.5cm thick; cut 8cm rings, 3cm holes. Set on floured parchment squares; proof 30-40 min until puffy, a fingertip dent springing back slowly.
3. Heat 1 litre neutral oil to 175°C in a heavy pot. Fry 2-3 at a time, 60-75 seconds per side, until deep golden, keeping oil at 170-180°C. Drain on a rack 2 minutes.
4. Whisk glaze until pourable. Dip warm tops, let excess drip, rest 10 min to set.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
