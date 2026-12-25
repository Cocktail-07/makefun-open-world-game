// Aether Vale — Open World — make.fun entrypoint (Node 22+).
// Gameplay: explore a 3600×2600 map across 5 regions, talk to 5 NPCs,
// complete 4 quests, and face a boss fight, with day/night cycles,
// weather, a minimap, touch controls, and synthesized sound effects.
// Controls: WASD/arrow keys move, Shift sprint, Space/J attack, E talk,
// Q potion, P pause, M mute (touch: D-pad plus ATK/TALK/HEAL buttons).
// Copies game/ and screenshots/ to the output dir and writes dossier.json.
// NOTE: vendor/makefun-game.ts from the competition kit starter was not
// available when this package was prepared; copy it unchanged from the kit
// and switch dossier writing to its buildDossier() before submitting.
import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || join(here, "out");
mkdirSync(out, { recursive: true });
for (const dir of ["game", "screenshots"]) {
  const src = join(here, dir);
  if (existsSync(src)) cpSync(src, join(out, dir), { recursive: true });
}
const shots = existsSync(join(here, "screenshots"))
  ? readdirSync(join(here, "screenshots")).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort()
  : [];
const dossier = {
  title: 'Aether Vale — Open World',
  description: 'A complete original open-world browser game on a 3600×2600 map: 5 regions, 5 NPCs, 4 quests, boss fight, day/night and weather, minimap, touch controls, synthesized sound effects. Static files, no network. Controls: WASD/arrow keys move, Shift sprint, Space/J attack, E talk/interact, Q drink potion, P pause, M mute; on touch use the D-pad and ATK/TALK/HEAL buttons.',
  entry: "game/index.html",
  screenshots: shots.map((f) => "screenshots/" + f),
};
writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log(JSON.stringify(dossier));
