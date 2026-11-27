# Uncensored AI for your PC

A Swiss-Tokyo Industrial Spec-Sheet clone & redesign of [uncensored-ai-pc.pages.dev](https://uncensored-ai-pc.pages.dev) featuring all 20 offline AI models & runners, interactive GPU VRAM tier filtering, a live local pull simulation, and 60fps damped-spring + 2D Canvas **Sakuga VFX** button and toggle animations.

## Features
- **Complete 20-Item Offline Catalog:** 13 abliterated & finetuned open-weight models (`[01]`–`[13]`) + 7 local tools and runners (`[14]`–`[20]`: Heretic, Ollama, LM Studio, llama.cpp, KoboldCpp, Jan, Open WebUI).
- **Hardware VRAM Filtering:** Interactive `8 GB`, `12 GB`, `16 GB`, and `24 GB` tier selector pads, sticky category pills, instant search, and live `≤ 8 GB ONLY` / `Models only` / `Sakuga VFX` switches.
- **Sakuga 60fps Canvas VFX:**
  - Primary buttons with press squash, 190ms impact-frame inversion, back starburst, tumbling crystal shards, cel-shaded cumulus smoke clouds, manga `ドン!` lettering, and rising smoke rings.
  - Copy buttons with spring-driven checkmark confirmation and 4-point `kira` sparkle glints.
  - Procedural Retina Canvas toggle switches with smear-dash, speed lines, right-wall impact wedges, cel-shaded liquid splash crown, droplets, and harmonic slosh fill.
- **Zero External Font Dependency:** Self-hosted `Archivo`, `Plus Jakarta Sans`, and `IBM Plex Mono`.

## Run Locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Credits
- **Curator Credit:** [awful (@itsawful911)](https://x.com/itsawful911) — gaming hacks · AI models explorer · Solo Dev
- **Button & Toggle VFX Inspiration:** [Sakuga VFX](https://sakuga-vfx.vercel.app/gallery/)
