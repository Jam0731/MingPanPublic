# CLAUDE.md

## Build & Run

```bash
npm install
npm run build
npx tsx examples/bazi-example.ts
npx tsx examples/all-systems.ts
```

## Project

MingPan is a pure TypeScript library for Chinese divination calculation. No server, no database, no external API calls.

Six systems: 八字 (bazi), 紫微斗数 (ziwei), 六爻 (liuyao), 梅花易数 (meihua), 大六壬 (daliuren), 奇门遁甲 (qimen).

## Architecture

- `src/index.ts` — public API entry point
- `src/mingpan/services/*/` — one service per divination system
- `src/mingpan/core/` — low-level algorithms (calendar, constants)
- `src/mingpan/output/` — Markdown text renderers
- `src/mingpan/utils/` — time normalization (lunar-to-solar)

## Conventions

- TypeScript strict mode
- Domain comments in Chinese (十神, 干支, etc.), technical comments in English
- All services are stateless and reusable
- Call `normalizeBirthInfo()` before passing dates to services
- Synchronous except bazi and ziwei (async due to iztro internals)
