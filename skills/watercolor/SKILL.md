---
name: watercolor
description: >-
  Builds storybook watercolour animations, videos, illustrations and lettering in code: wet washes that mix, dark dried
  edges, water blooms, sepia ink line, paper grain, and colour that spreads from falling drops, exported as MP4 (vertical
  9:16 or any size). Use when something should look painted in watercolour, like a children's book or a soft hand-painted
  scene, or when the user asks for acuarela, cuento ilustrado o pintado a mano. Not for oil paint, ink wash in black, or
  copies of a known illustrator.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.1.0"
---

# Watercolor

Watercolour is **water that carries a little colour, and paper that shines through it**. `assets/water.js` has the washes, the ink and the pieces that move, `assets/stage.js` the paper and the clock, and `assets/scene.js` a finished example.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **White is paper.** Never paint white. Leave it, or take the paint away with `lift`.
2. **No wash has only one colour.** Give it one or two more with `to`: warmer towards the light, cooler in the shade.
3. **From light to dark, from far to near.** Far things are pale, blue and without line. Near things have more pigment and a clear line.
4. **Soft edges for air and water, hard edges for things.** `wet` for clouds, shadows and cheeks, and nothing else.
5. **One saturated colour,** in the hero. In the example, the yellow raincoat and the red umbrella.
6. **Thin sepia line, never black.** From 1.5 to 3, and a little apart from the colour.
7. **The painting has an edge.** Let it end before the paper does, with an uneven border.

## Steps

1. **Write a tiny story:** somebody, somewhere, and one thing that changes (it rains, it blooms, night falls).
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the character, the words and the signature.
3. **Paint in pieces.** What does not move goes in one big `piece`. Each thing that moves has its own, painted around its joint. Each `piece` needs a different name for each different picture.
4. **Inside a piece,** object by object: `thing`, or `cover`, `wash`, shade with a second `wash`, and `ink`.
5. **Colour arrives:** draw the scene with `drawing`, and then the same scene inside `flood`.
6. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
7. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts.

`references/style.md` has the numbers behind the look, a palette, times and five subjects: read it before you choose colours and speeds. `examples/flower.js` is a second, shorter scene.

## How it moves

- **Slowly.** Swings of 1.5 to 3 seconds with `sway`, small angles, 0.02 to 0.06.
- **Pieces turn around their joint:** paint a leaf with its foot at (0, 0), a head with its neck at (0, 0).
- **`boil: 2`** gives two versions of a piece that take turns. Use it for characters and plants, not for the background.
- **A drop falls,** it lands with its sound, and only then the colour spreads.
- **Change scene** with clean water: `flood` with the next page.

## Before rendering

- [ ] There is white paper in the picture, not only around it.
- [ ] The hero is the most saturated thing.
- [ ] Washes show two colours and a dark edge at full size.
- [ ] No piece is cut by its box. If it is, make the box bigger.
- [ ] For vertical social video: nothing important against the right edge or in the bottom fifth, except the signature.

## Do not

- Imitate a named illustrator, or draw characters from known books.
- Call `wash` again and again outside a `piece`: it is slow, and the paint stays still while the thing moves.
- Use black, neon colours, or drop shadows.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The font is included, so it works offline. It has the letters of the western European languages.
