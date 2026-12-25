import { mkdirSync, writeFileSync } from "node:fs";

// One-line review of my own 2026: a star rating, a trailer-versus-film
// turn, and three concrete beats (rent, inbox, houseplant) landing on
// the plastic plant.
const line =
  "★★☆☆☆ — 2026 had a great trailer ('new year, new me'), but the film was mostly me paying rent, fearing my inbox, and faithfully watering a plastic plant.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
