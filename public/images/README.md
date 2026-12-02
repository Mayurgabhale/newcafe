# Photography — shot list

Every image slot on the site shows an art-directed tonal placeholder (labelled
with the file name it expects) until you drop a real photo at that path.
No code changes needed: the file name is the contract.

**Direction:** natural window light, warm whites, pale stone and oak, shallow
depth of field, a lot of negative space. No flash, no heavy filters, no neon.
Export as JPG, sRGB, long edge 2000–2400px; Next.js handles AVIF/WebP + resizing.

| Path | Ratio | Subject |
|---|---|---|
| `hero-still.jpg` | 16:9 (wide) | Optional static hero for phones / low-power devices (a photo, or a screenshot of the 3D hero scene). |
| `story/interior-window.jpg` | 4:5 | Morning light across the stone counter / window. |
| `story/pour-detail.jpg` | 3:4 | Close-up milk pour into a ceramic cup. |
| `story/founder-hands.jpg` | 4:5 | Hands around a warm cup. |
| `drinks/<slug>.jpg` | 4:5 | One per menu item — slugs are in `src/data/menu.ts` (e.g. `mew-cloud-latte.jpg`, `mew-matcha-cloud.jpg`, `strawberry-matcha.jpg`, `injeolmi-latte.jpg`). |
| `gallery/window-seat.jpg` … `gallery/doorway.jpg` | mixed | Nine atmosphere shots — names listed in `src/components/sections/Gallery.tsx`. |
| `instagram/ig-1.jpg` … `ig-6.jpg` | 1:1 | Square feed-style crops. |

Also replace `/public/og.jpg` (1200×630) with a hero photograph for social sharing.
