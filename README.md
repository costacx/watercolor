# Watercolor

**A storybook watercolour animation skill for AI agents.** Washes that run into each other, edges that dry dark, marks of water, sepia ink, and paper with its grain. A drop falls on an ink drawing, and the colour spreads. All in code: no image generator and no footage.

<p align="center"><img src="media/demo.webp" width="300" alt="An ink drawing takes colour where drops of water fall. A robot with a yellow raincoat walks in the rain with a snail, jumps into a puddle, and a rainbow comes out"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. A page is drawn in ink. Drops fall on it, and where each one lands the colour spreads. A robot with a raincoat walks in the rain with a snail. In the second row it jumps into a puddle, the rain stops, and a rainbow is painted. Clean water washes the page, and each letter of the signature arrives as a drop of paint.

## Install

```bash
npx skills add costacx/watercolor
```

Or copy `skills/watercolor/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the watercolor skill. Vertical 5-second video for a flower shop: an ink drawing of a pot takes colour with three drops, a plant grows, three flowers open, and "in bloom" appears.

> Use the watercolor skill. A storybook page for my children's nursery: a bear and a duck cross a wooden bridge at sunrise, leaves fall, and our name is painted letter by letter. 10 seconds, 1080x1920.

More prompts, and a step-by-step guide, in the [mini manual](skills/watercolor/MANUAL.md).

## What it does

- **Real behaviour of paint:** colours that mix while they are wet, edges that dry darker, blooms, grain.
- **Colour that spreads** from the places where drops fall.
- **Pieces that keep their paint** when they move, with a small tremble of the brush.
- **Sepia line,** thin and irregular, that can appear before the colour.
- **Words painted in watercolour,** one letter or a whole line.
- **Clouds and lights** taken out with a clean brush.
- **Rain, splashes, stains** and a music box to go with them.
- **MP4 export** in any size.

## Frames

| | | |
|---|---|---|
| ![Colour spreading over the ink drawing](media/frame-1.jpg) | ![The robot and the rainbow](media/frame-2.jpg) | ![The signature](media/frame-3.jpg) |

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/watercolor/scripts/requirements.txt
python3 skills/watercolor/scripts/capture.py skills/watercolor/assets sheet   # contact sheet
python3 skills/watercolor/scripts/capture.py skills/watercolor/assets video   # 1080x1920 MP4
```

To play it live, without sound, run `python3 -m http.server -d skills/watercolor/assets` and open `http://localhost:8000`.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [cubism](https://github.com/costacx/cubism) | front and profile at once, in bold colour planes |
| [linocut](https://github.com/costacx/linocut) | white cuts carved into black ink |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |
| [needle-felting](https://github.com/costacx/needle-felting) | soft wool, fuzzy edges and felt leaves |
| [cardboard](https://github.com/costacx/cardboard) | boxes, tape and corrugated edges in 3D |
| [wooden-puppets](https://github.com/costacx/wooden-puppets) | carved blocks, chipped paint and twisted cord |
| [embroidery](https://github.com/costacx/embroidery) | satin stitch, frayed patches and a needle that sews |
| [cutout](https://github.com/costacx/cutout) | magazine cuttings, halftone dots and ransom-note letters |
| [origami](https://github.com/costacx/origami) | sheets that really fold, cranes and pleated forests |
| [surrealism](https://github.com/costacx/surrealism) | melting shapes, impossible objects and old varnish |
| [post-impressionism](https://github.com/costacx/post-impressionism) | thick strokes that follow a current, painted live |
| [pop-art](https://github.com/costacx/pop-art) | thick ink, dot screens and a big "POW!" |
| [bauhaus](https://github.com/costacx/bauhaus) | circles, squares and triangles that build a poster |
| [ukiyo-e](https://github.com/costacx/ukiyo-e) | a Japanese print, made colour by colour, that comes alive |
| [rubber-hose](https://github.com/costacx/rubber-hose) | a 1930s cartoon, with its worn film and its own band |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com).

MIT licensed. See [NOTICE](NOTICE.md) for the font and the CostaCX brand.
