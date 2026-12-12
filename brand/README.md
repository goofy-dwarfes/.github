# goofy dwarfes brand

<img src="logo/mark-sticker.svg" width="160" alt="goofy dwarfes mascot">

## The mascot

Our mascot is a dwarf with a dented helmet, one floppy horn with a bandage, a big ginger beard and googly eyes that look two ways. The dwarf tries hard and gets it almost right. That is the studio in one face.

## Name

- Write it in lower case: **goofy dwarfes**.
- The spelling "dwarfes" is on purpose. Do not fix it.

## Logo files

| File | Use it for |
| --- | --- |
| [`logo/mark.svg`](logo/mark.svg) | Mascot only, transparent. App icons, small spots. |
| [`logo/mark-sticker.svg`](logo/mark-sticker.svg) | Mascot with white outline. Stickers, busy backgrounds. |
| [`logo/avatar.svg`](logo/avatar.svg) | Square avatar. GitHub, Discord, socials. |
| [`logo/lockup-light.svg`](logo/lockup-light.svg) | Mascot + name, on light backgrounds. |
| [`logo/lockup-dark.svg`](logo/lockup-dark.svg) | Mascot + name, on dark backgrounds. |
| [`logo/wordmark-light.svg`](logo/wordmark-light.svg) | Name only, on light backgrounds. |
| [`logo/wordmark-dark.svg`](logo/wordmark-dark.svg) | Name only, on dark backgrounds. |
| [`logo/wordmark-mono.svg`](logo/wordmark-mono.svg) | One color. Stamps, merch, embossing. |
| [`banner/`](banner/) | README and page headers, light and dark. |
| [`social/social-preview.svg`](social/social-preview.svg) | 1280×640 link preview card. |
| [`png/`](png/) | PNG exports of all of the above, plus `favicon.ico`. |
| [`art/`](art/) | Illustrations: hero cave layers, forge backdrop, clipart (minecart, pickaxe, torch, gems, chest, ale mug and more). See [`art/_sheet.png`](art/_sheet.png). |

All text in the SVGs is outlined, so they look the same everywhere with no font installed.

## Colors

| Name | Hex | Use |
| --- | --- | --- |
| Ink | `#1A1426` | Outlines, text on light |
| Cave | `#2B1E4F` | Dark backgrounds |
| Deep cave | `#1C1236` | Darkest background, shadows |
| Amethyst | `#7B5CFF` | Accent, glow, links |
| Gold | `#FFC83D` | Wordmark, highlights, buttons |
| Ginger | `#F2802E` | Beard, warm accent |
| Cream | `#FFF4E0` | Light backgrounds, text on dark |
| Iron | `#9AA8BC` | Helmet, neutral UI |

## Type

- **Headings and logo:** [Lilita One](https://fonts.google.com/specimen/Lilita+One) (SIL OFL).
- **Body text:** [Nunito](https://fonts.google.com/specimen/Nunito) (SIL OFL).

## Style rules

- Thick dark outlines with round corners.
- Flat colors. One soft highlight is fine.
- Sparkles and gems for decoration. Do not overdo it.
- Keep space around the logo, at least the height of the helmet.
- Do not stretch, recolor or rotate the mascot.

## Edit or rebuild

All files come from one script. Change shapes or colors in [`src/build.mjs`](src/build.mjs), then run:

```sh
cd brand/src
pnpm install
pnpm build   # needs ImageMagick with librsvg for the PNGs
```
