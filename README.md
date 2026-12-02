# MEW CAFÉ — website

*A little pause. A lot of comfort.*

A premium, art-directed website for a Korean-inspired café in Pune, built with
**Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion · React Three Fiber**.

## Quick start

```bash
npm install
cp .env.example .env.local   # optional: add site URL + WhatsApp number
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

Deploys as-is to Vercel (or any Node host).

## ✏️ What you need to fill in

Nothing about the business has been invented. Every unknown detail renders as a
small dashed **placeholder chip** until you supply it.

| What | Where |
|---|---|
| Address, area, postcode, map coordinates | `src/config/site.ts` → `address`, `geo` |
| Google Maps embed | `src/config/site.ts` → `mapEmbedUrl` (Maps → Share → Embed a map → copy the `src`) |
| Opening hours | `src/config/site.ts` → `hours` |
| Phone, email, Instagram, Zomato/Swiggy | `src/config/site.ts` |
| WhatsApp ordering number | `.env.local` → `NEXT_PUBLIC_WHATSAPP_NUMBER` (digits, country code first) |
| Site URL (SEO, sitemap, OG) | `.env.local` → `NEXT_PUBLIC_SITE_URL` |
| Menu items, descriptions, **prices** | `src/data/menu.ts` (prices are `null` → “Price TBC”) |
| Story copy | `src/components/sections/Story.tsx`, `src/app/story/page.tsx` |
| Photography | `public/images/` — see `public/images/README.md` for the shot list |
| Contact form delivery | `src/app/api/contact/route.ts` (validated + logged; wire to Resend/SMTP/webhook) |

## Structure

```
src/
  app/                 routes: / · /menu · /story · /gallery · /visit · /api/contact
                       + sitemap, robots, manifest, not-found, page transitions (template.tsx)
  config/site.ts       all business details (single source of truth)
  data/menu.ts         menu categories + items
  components/
    layout/            Navbar (transparent → ivory on scroll, animated mobile menu), Footer
    sections/          Hero, Intro, SignatureDrinks, MenuSection, FeaturedDrink, Gallery,
                       Story, Visit, ContactForm, InstaGrid
    three/             HeroScene, ShowcaseScene, procedural Cup, Steam shader, canvas textures
    ui/                Reveal/SplitText, MagneticButton, TiltCard, SmartImage, ProductDialog,
                       Loader, Cursor, Marquee, Logo, PageHeader
    providers/         Lenis smooth scroll, Framer MotionConfig
  hooks/useCan3D.ts    device capability + viewport hooks
  lib/                 utils (WhatsApp/directions links, price formatting), validation
```

## 3D & performance

- **No 3D downloads.** The cup, saucer, stone table and latte art are modelled
  procedurally (lathe geometry + canvas textures) — zero GLB/HDR requests.
- Three.js is **code-split** and only loaded when `useCan3D()` passes:
  WebGL available, ≥768px wide, ≥4 cores / ≥4 GB, no Save-Data, no reduced motion.
  Everyone else gets a static still (`hero-still.jpg` if supplied, else a vector still life).
- Render loops pause when a canvas scrolls out of view; DPR drops automatically
  if frame rate declines (`PerformanceMonitor`).
- Window-light shadows come from invisible “gobo” geometry, so the light pattern
  is real and drifts slowly across the table.
- Images: `next/image` with AVIF/WebP, responsive `sizes`, lazy loading.

## Motion & accessibility

- Reduced motion respected everywhere (`MotionConfig reducedMotion="user"`,
  CSS fallbacks, no Lenis, no loader, no cursor, no 3D).
- Custom cursor only on fine pointers; native cursor elsewhere.
- Semantic landmarks, skip link, keyboard-navigable menu tabs (arrow keys),
  focus-trapped product dialog (Esc to close), labelled form fields with inline errors.
- Sage `#A5A58D` is decorative only; text uses a deeper sage (`sage.ink`) for AA contrast.

## Brand tokens

`ivory #F5F0E8 · oat #E6D9C8 · espresso #4A332A · sage #A5A58D · charcoal #292622`
Type: Fraunces (editorial serif, optical sizes) + Manrope (sans).
