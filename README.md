# Last Light Lagoon

[![make.fun competition](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![live rank](https://make.fun/badge/best-fishing-game-20261213-1200/rezerezerezere/last-light-lagoon/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![live reward](https://make.fun/badge/best-fishing-game-20261213-1200/rezerezerezere/last-light-lagoon/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)

Entered in the make.fun bounty [Make the best fishing game](https://make.fun/bounty/best-fishing-game-20261213-1200).

A small fishing game set on a wooden dock at sunset. You cast into the lagoon,
wait for a bite, fight the fish on a tension line, and sell the day's catch
into better rods and bait before the light runs out.

Open `game/index.html` in a desktop browser. It plays fully offline from that
one file — no network requests, no external assets, everything is drawn and
sounded in code. Running `node main.ts` (Node 22.18+) validates the game file
and copies it to `out/index.html`.

## How to play

1. Hold **Space** or the mouse button to charge your cast. The power meter
   fills beside the fisherman; release to throw. Longer casts reach deeper
   water, where the rarer fish live.
2. Watch the bobber. A curious fish swims over, then the bobber dips and a
   **BITE!** prompt flashes. Press Space or click inside the short window to
   set the hook.
3. Hold to reel. Holding pulls the fish in but drives line tension up; the
   fish surges on its own, too. Ease off before tension hits the red or the
   line snaps and the fish is gone. Fill the reel progress bar to land it.
4. Each catch is counted, weighed, and paid in coins on the spot. The catch
   card shows the species, rarity, weight, and value.
5. Spend coins in the **Shop** (button or `S`) on rods that cast farther and
   reel faster, and bait that draws rarer fish. The **Log** (button or `L`)
   lists the day's catches and what they were worth.
6. A day lasts three minutes of daylight. When the sun sets you get the day's
   tally — fish caught and coins earned — and can start the next day with
   your gear and coins intact.

## Controls

- **Space / mouse hold and release** — charge and cast; set the hook; reel
- **S** — shop panel, **L** — catch log, **Esc** — close panel
- **Enter** — start the next day from the sunset summary
- **Sound button** — turns the generated WebAudio blips on or off (off by default)

## What's in the lagoon

Eight species, from the common Ember Minnow to the Old King Marlin that almost
never shows. Rarity, weight, and cast distance all feed the coin value.

| Species | Rarity | Weight | Base value |
|---|---|---|---|
| Ember Minnow | Common | 0.1–0.5 kg | 4 coins |
| Dusk Perch | Common | 0.3–1.4 kg | 9 coins |
| Lagoon Bream | Common | 0.4–2.0 kg | 13 coins |
| Violet Carp | Uncommon | 0.8–3.6 kg | 26 coins |
| Lantern Pike | Uncommon | 1.0–4.5 kg | 38 coins |
| Sunset Koi | Rare | 0.6–2.8 kg | 75 coins |
| Moonfin Eel | Rare | 1.2–5.5 kg | 95 coins |
| Old King Marlin | Legendary | 6–14 kg | 260 coins |

Gear: Bamboo, Cedar, and Carbon rods; Worms, Glow Grubs, and a Golden
Lure for bait.

The scene is a layered canvas painting — gradient sunset sky, sun glitter on
the water, two hill lines with pine silhouettes, animated fish under the
surface, reeds, fireflies, a lantern on the dock, and a bucket that already
has something in it.

## Screenshots

`screenshots/` holds four renders of the game itself, taken headless from the
demo states built into the page (`?demo=cast`, `?demo=bite`, `?demo=catch`,
`?demo=shop`): line in the water with a fish approaching, a Sunset Koi on the
line with the tension bar, the catch card, and the log/shop panel showing the
day's earnings.

## Pending for submission

- `vendor/makefun-game.ts` — this file comes from the bounty kit and has not
  been added yet. It is intentionally absent rather than recreated.
- A public GitHub repository (or source bundle), the make.fun account, a
  Solana payout wallet, and the coding-agent session transcripts still need
  to be sorted out before this can be entered.

## License

MIT — see `LICENSE`.
