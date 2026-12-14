// Last Light Lagoon — entry builder.
// Copies the offline game and its screenshots to the output folder and
// writes dossier.json there with the vendored make.fun library.
// Run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const root: string = dirname(fileURLToPath(import.meta.url));
const gameFile: string = join(root, "game", "index.html");

if (!existsSync(gameFile)) {
  console.error("Missing game/index.html");
  process.exit(1);
}

const html: string = readFileSync(gameFile, "utf8");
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

const out: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
console.log("Last Light Lagoon: game, screenshots and dossier.json written to", out);
