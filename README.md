# The Night Drive — Concept Campaign Site

An unofficial, fan-made concept project inspired by the visual language of premium
automotive brand websites. Built for design and portfolio purposes only.

**Not affiliated with, endorsed by, or representing Mercedes-Benz AG.**
All vehicle names, designs and specifications are fictional.

## Stack
- React 18 + Vite
- Tailwind CSS
- Framer Motion

## Getting started
```
npm install
npm run dev
```
Then open the local URL Vite prints (usually http://localhost:5173).

To build for production:
```
npm run build
npm run preview
```

## Structure
```
src/
  components/     one component per section (Nav, Hero, VehicleIntro, TechStats,
                   InteriorSection, Configurator, ParisSection, Footer)
                   plus shared visuals (CarSVG, NightCity, LightRail, LightStreaks, Reveal)
  data/           constants.js — exterior colours, wheel styles, ambient light moods
  hooks/          useCountUp.js — scroll-triggered animated counters
  App.jsx         page composition + shared configurator/ambient state
```

## Notes
- `src/data/photos.js` centralizes all imagery: free, commercial-use night
  photography sourced from Unsplash (Unsplash License — no attribution
  required, credited in the footer anyway). Swap these URLs for your own
  licensed assets in production; nothing else in the code needs to change.
- The configurator can't recolor a photograph the way it could an
  illustration, so exterior colour changes are applied as a live tint over a
  grayscale base photo (`mix-blend-mode: color`) rather than swapping in
  different real cars.
- There is one small, hidden interaction on the site — it doesn't affect the
  core experience and isn't documented here on purpose.
- Respects `prefers-reduced-motion`.
