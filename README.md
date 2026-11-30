# Pocket Planet

A zen idle game for the browser. Travelers drift down to a small floating island and leave stardust. Stardust calls capsules, capsules hold finds, and you arrange the finds on a square grid.

Three things set it apart from the games it grew out of:

- **Scenes.** Certain finds come alive when they touch. There are 27 to discover, and the Almanac keeps a riddle for each.
- **Aimed capsules.** You choose the tile a capsule lands on, and the tile, its neighbours and the hour shape what is inside.
- **The island plays itself.** A line of light sweeps the island and plays what it crosses. Column is time, row is pitch, and each set of finds has its own voice.

There are 104 finds in 8 sets. Every rare and legendary has a power of its own.

## Play

Open `index.html` in a recent browser. It is one self-contained page, but it loads three.js r128 and two fonts from CDNs, so it needs a network connection. Progress is saved in the browser's local storage.

| Action | How |
| --- | --- |
| Look around | Drag the ground; scroll or pinch to zoom |
| Turn the view | The two arrow buttons, or `Q` and `E` |
| Move something | Drag it to another tile |
| Turn, store or sell | Tap it, then use the bar at the bottom (`R` turns) |
| Gather stardust | Sweep the pointer over it |
| Call a capsule | Press the button, tap a free tile, tap it again to confirm |

The Almanac's "Prototype tools" can add stardust, drop a rare or legendary capsule, and flip day and night.

## Build

`index.html` is generated. Edit the files in `src/`, then run:

```
python3 build.py
```

| File | Holds |
| --- | --- |
| `src/head.html` | Markup and styles |
| `src/core.js` | Renderer, lights, mesh helpers |
| `src/items.js` | The catalogue: every find's model, animation and power |
| `src/extras.js` | Scenes, aimed capsules, the soundtrack |
| `src/game.js` | Grid, travelers, saving, interface, the main loop |

## More

- [`docs/design.md`](docs/design.md) has the rules, the numbers, the full catalogue, every scene, and future work.
- [`prototypes/sphere/`](prototypes/sphere/) is the first prototype, a planet you spin. It is kept because the long-term idea is for the island to close into one.

## Status

A prototype. The economy is tuned to show the loop quickly, not for a real idle pace, and the soundtrack has not been mixed by ear.
