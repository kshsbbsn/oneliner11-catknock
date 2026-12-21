// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revised for a sharper, more specific excuse and a cleaner final twist.
const entry =
  "I didn't knock your favorite mug off; I promoted it to floor decor, since you kept parking it at the edge like a coward and its handle had clearly been begging for a career in archaeology.";

const out = "/output/entry.txt";
try {
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, entry + "\n", "utf8");
} catch {
  writeFileSync("./entry.txt", entry + "\n", "utf8");
}
console.log(entry);
console.log(`characters: ${entry.length}`);
