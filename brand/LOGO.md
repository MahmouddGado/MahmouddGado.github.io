# Logo Brief: Mahmoud Gado, Applied AI Engineer

Website: https://mahmouddgado.github.io/

![Logo mark](logo-mark.png)

![Horizontal lockup](logo-lockup.png)

---

## 1. What the website says (the logo's starting point)

| Item | From the site |
|---|---|
| Name | **Mahmoud Gado** |
| Role | Applied AI Engineer, Forward Deployed, Cairo, Egypt |
| Headline | "I turn slow, manual work into AI systems that **run themselves.**" |
| What he builds | LLM agents, RAG pipelines, and the web and mobile apps around them, deployed into real fintech and enterprise systems |
| Signature project | OMS Mail Agent: a 7-step pipeline (Read, Classify, Extract, Approve, Execute, Verify, Reply). The LLM only does three steps and every action that changes a system runs as fixed code. |
| Visual motifs | Animated neural network in the hero, a pipeline that runs step by step, a terminal prompt `>_` before the role, a GitHub contribution graph |
| Tone | Engineering-first, calm, precise, honest ("nothing is sent without an explicit click") |
| Current logo | A lime square with "MG" set in mono type (nav bar). It works, but it is a placeholder rather than a mark. |

**Core idea for the logo:** *structured, reliable automation.* Not a "magic AI" sparkle or a brain. The brand is about AI held inside a clear, deterministic pipeline, built by one engineer.

---

## 2. The concept: "MG as a pipeline"

The monogram **MG** is drawn as one circuit or pipeline diagram:

- **Strokes = connections.** Both letters are made from straight, single-weight lines with rounded ends, like edges in a graph or traces on a board.
- **Hollow nodes = pipeline steps.** Small rings sit on the corners of the letters: three on the M, three on the G. Six steps that carry the work forward, like the step cards on the site.
- **Solid dot = the output.** The G's inner bar ends in one larger filled dot. That is the result the system produces on its own: "run themselves."
- **The M's middle node** sits lower, where the two diagonals meet, so it also reads as a neuron joining two inputs. That links it to the neural network in the hero.
- **The G is angular**, not round. It is built only from right angles, which matches the "fixed, deterministic code" message and keeps both letters on the same grid.

Read left to right, the mark is input to steps to result. That is the story the whole site tells.

---

## 3. Construction

All geometry is on a **512 × 512 grid** (see `logo-mark.svg`).

| Element | Spec |
|---|---|
| Container | Rounded square, corner radius 112 (about 22% of the side), 4 px border `#252932` on dark |
| Stroke weight | 28 units, `stroke-linecap: round`, `stroke-linejoin: round` |
| M | Stems at x = 104 and x = 226; top y = 160, baseline y = 360; diagonals meet at (165, 252) |
| G | Box from x = 286 to 416, y = 160 to 360; inner bar from (416, 266) to (352, 266) |
| Gap between letters | 60 units between stroke centres |
| Hollow nodes | r = 17, 10-unit ring, filled with the background colour |
| Output dot | r = 26, solid |
| Optical centre | The letter pair spans x 104–416 and y 160–360, centred in the tile |

**Clear space:** keep empty space around the mark at least equal to the height of one hollow node with its ring (about 1/14 of the tile).

**Minimum sizes**
- Full mark with hollow nodes: 48 px and up.
- Below 48 px (favicon, tab icon): use `favicon.svg`. The rings are dropped, the stroke is heavier (44) and only the output dot stays.

---

## 4. Colour

Taken from the site's design tokens (`src/app/globals.css`).

| Role | Name | Hex |
|---|---|---|
| Primary accent | Lime | `#c8f560` |
| Background | Ink black | `#0a0b0d` |
| Surface | Graphite | `#121418` |
| Border | Slate line | `#252932` |
| Text | Off-white | `#f5f6f7` |
| Secondary text | Steel | `#a3abb8` |
| Light background | Paper | `#f3f4f6` |
| Text on light | Ink 2 | `#4a5160` |

**Approved combinations**
1. **Primary:** lime lines on ink black (`logo-mark.svg`). Use this on the site, social avatars and dark backgrounds.
2. **Inverse:** ink-black lines on a lime tile (`logo-mark-lime.svg`). This matches the current nav badge and is the favicon.
3. **On light pages:** keep the dark tile and place it on Paper (`logo-lockup-light.svg`). Do not put lime lines straight on white, because the contrast is too low.
4. **One colour:** all black or all white, for print, stamps and embossing.

---

## 5. Typography (lockup)

| Line | Font | Style |
|---|---|---|
| Name: "Mahmoud Gado" | **Bricolage Grotesque** (the site's heading font) | SemiBold 600, tight tracking (−3%) |
| Descriptor: "`>_` APPLIED AI ENGINEER" | **Geist Mono** (the site's mono font) | Medium 500, uppercase, wide tracking (+13%); the `>_` in lime, bold |

Layout: the mark on the left, about 1.3× the cap height of the two text lines together. The name and descriptor are left-aligned and start one node-width to the right of the tile.

---

## 6. Files

| File | Use |
|---|---|
| `logo-mark.svg` / `.png` | Primary mark, dark |
| `logo-mark-lime.svg` / `.png` | Inverse mark, lime tile |
| `favicon.svg`, `favicon-512.png`, `favicon-32.png` | Browser tab, app icon, small sizes |
| `logo-lockup.svg` / `.png` | Mark + name + role, dark background |
| `logo-lockup-light.svg` / `.png` | Same, light background |

The PNGs are rendered at 2× from the SVGs. The lockup SVGs use live text, so for print, convert the text to outlines first, or use the PNG.

---

## 7. Do and don't

**Do**
- Keep every stroke the same weight. The single weight is what makes it read as a system.
- Keep the output dot solid and larger than the step nodes.
- Animate it, if needed, the way the site animates the pipeline: light each node from the top-left of the M to the output dot, one after another.

**Don't**
- Add gradients, glows, drop shadows or 3D.
- Replace the angular G with a round one.
- Add a brain, sparkle, robot or chip icon. The pipeline already says "AI engineer."
- Recolour the lime to another green, or stretch or rotate the mark.

---

## 8. Prompt for an AI image generator (optional)

To explore alternatives with an image model, start from this prompt:

> Minimal flat vector logo, monogram "MG" for an applied AI engineer. The letters are drawn as a single-weight line circuit or pipeline diagram with rounded line ends: an angular M and a squared, right-angled G. Small hollow ring nodes sit on the corners like pipeline steps, and the G's inner bar ends in one larger solid dot as the output. Lime green (#c8f560) lines on a near-black (#0a0b0d) rounded square app-icon tile. Geometric, precise, calm, developer aesthetic, lots of negative space, no gradients, no shadows, no brain or robot imagery, no text other than MG.

---

## 9. Putting it on the site

1. Copy `favicon.svg` to `src/app/icon.svg`. Next.js picks it up as the favicon; you can then delete `src/app/favicon.ico`.
2. In `src/components/Nav.tsx`, replace the `MG` text badge with `<img src="/logo-mark.svg" alt="" width={36} height={36} />` after copying `logo-mark.svg` into `public/`.
3. Optionally, use `logo-lockup.png` as the Open Graph image in `src/app/layout.tsx` instead of the portrait.
