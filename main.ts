// Last Light Lagoon — entry builder.
// Validates the game file and copies it to out/ for submission.
// Run: node main.ts   (Node 22.18+ runs TypeScript directly)
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root: string = dirname(fileURLToPath(import.meta.url));
const gameFile: string = join(root, "game", "index.html");

if (!existsSync(gameFile)) {
  console.error("Missing game/index.html");
  process.exit(1);
}

const html: string = readFileSync(gameFile, "utf8");

// The game must play offline: no external requests of any kind.
const external: string[] = html.match(/https?:\/\/[^"'\s)]+/g) ?? [];
if (external.length > 0) {
  console.error("External URLs found, game must be offline:", external);
  process.exit(1);
}
for (const marker of ["<canvas", "Last Light Lagoon", "requestAnimationFrame"]) {
  if (!html.includes(marker)) {
    console.error(`game/index.html is missing expected marker: ${marker}`);
    process.exit(1);
  }
}

const outDir: string = join(root, "out");
mkdirSync(outDir, { recursive: true });
copyFileSync(gameFile, join(outDir, "index.html"));

const shots: string[] = ["cast", "bite", "catch", "shop"]
  .map((n) => join(root, "screenshots", `${n}.png`))
  .filter((p) => existsSync(p));

console.log("Last Light Lagoon");
console.log(`  game/index.html  ${(statSync(gameFile).size / 1024).toFixed(1)} KB, offline, no external URLs`);
console.log(`  out/index.html   copied, ready to open in a desktop browser`);
console.log(`  screenshots      ${shots.length}/4 present`);
console.log("  pending          vendor/makefun-game.ts (from the bounty kit, not yet added)");
