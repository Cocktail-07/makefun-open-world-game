# Aether Vale — An Open World Adventure

A complete, original open-world browser game in **one single HTML file** (`index.html`).
No dependencies, no assets, no build step, no network — just open it in any modern
browser (desktop or mobile) and play, fully offline.

You are **Wren**, a young adventurer in the Vale. Star Shards have fallen, slimes
plague the forge, and something huge has woken in the eastern dunes…

## How to play

Open `index.html` in a browser and click **Begin Adventure**.

### Controls

| Action | Keyboard | Touch |
|---|---|---|
| Move | `W A S D` or arrow keys | On-screen D-pad |
| Sprint | `Shift` | — |
| Attack | `Space` or `J` | **⚔ ATK** button |
| Talk / interact | `E` (near a villager) | **TALK** button |
| Drink healing potion | `Q` | **🧪 HEAL** button |
| Pause / mute | `P` / `M` | — |

### Goal

Complete all **4 quests** and defeat the **Ember Golem**:

1. **Shards of Starlight** — Elder Mira asks you to recover 8 Star Shards scattered
   across every region (cyan dots on the minimap).
2. **Slime Trouble** — Bram the Smith wants 5 slimes defeated in the fields.
3. **Moonpetal Remedy** — Lina the Herbalist needs 6 Moonpetal herbs from
   Whisperpine Forest and the Mirror Lake shore.
4. **The Ember Golem** — once the village trusts you, Captain Sol sends you east
   to face the boss. Return to him to win.

Villagers with a floating **!** have a quest for you; **?** means you can hand one in.
**Pip the Trader** sells healing potions for 15 coins.

## Features

- **A real open world** (3600 × 2600 px) with five distinct regions: Sunmeadow
  Village & Fields, Whisperpine Forest, Mirror Lake (you can wade — slowly!),
  the Ember Dunes, and snowy Frostpeak beneath a mountain range.
- **NPCs & dialogue** — five named villagers with quest states, markers and
  context-aware lines; a working shop.
- **Combat** — directional sword swings with crits, knockback, damage numbers and
  particles against slimes, thorn wolves, dune skeletons and a 340-HP boss with a
  glowing core. Creatures wander, aggro, chase and hit back; the world respawns
  them so it never empties.
- **Progression** — XP, levels (heal + more damage + more max HP), coins, an
  inventory (shards, herbs, potions), pickups (coins, hearts) and quest rewards.
- **Living world** — a full day/night cycle with dawn/dusk, lamplight and window
  glow at night, stronger creatures after dark, and rolling weather (clear, rain
  that slows you, snowfall) with particle precipitation.
- **Minimap & quest tracker** — live region map with player, villagers, shard and
  boss markers plus a camera viewport rectangle; HUD with HP/XP bars and progress.
- **Game feel** — smooth camera, y-sorted rendering, procedurally drawn characters,
  houses, trees, crystals and cacti (all Canvas, zero image assets), floating text,
  screen-space night lighting, hurt flash, toasts, pause, death/respawn, a win
  screen with your stats, and tiny synthesized sound effects (WebAudio, mutable).
- **Mobile friendly** — responsive full-screen canvas with touch D-pad and
  action buttons.

## Tech

- Pure HTML/CSS/JavaScript + Canvas 2D. **Zero external dependencies** — the whole
  game (world generation, rendering, AI, quests, audio) is hand-written in the one
  file, so it runs offline from `file://`.
- Deterministic seeded RNG world generation: the same Vale on every visit.
- Viewport culling and y-sorted draw lists keep it smooth at 60 fps.
- All names, art, dialogue and code are original.

## Tips

- Sprint (`Shift`) across the fields; wading the lake is slow.
- Wolves hit hard — level up on slimes first, and keep a potion (`Q`) ready.
- At night creatures are faster. Follow the lamplight home.
- The Golem telegraphs nothing — circle-strafe, strike, and back off.
