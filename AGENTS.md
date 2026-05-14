# AGENTS.md — AI Agent Coding Guide

This file provides orientation for AI coding agents (Claude Code, Cursor, Copilot, Windsurf, etc.) working on this codebase.

## Repository Overview

**MingPan** is a pure calculation engine for Chinese divination (术数). It contains NO server code, NO authentication, NO database. Every function takes input and returns output synchronously (or with async for bazi/ziwei).

## Tech Stack

- **Language**: TypeScript (strict mode)
- **Runtime**: Node.js >= 18
- **Module System**: CommonJS (output), ES modules (source)
- **Dependencies**: `iztro` (紫微斗数), `lunar-javascript` (农历历法)

## Project Structure

```
src/
├── index.ts                    # Main entry point — all public API exported here
├── mingpan/
│   ├── core/                   # Low-level algorithms (calendar, constants, core calculations)
│   ├── services/               # Business logic per divination system
│   │   ├── bazi/               # 八字 (BaZi)
│   │   ├── ziwei/              # 紫微斗数 (Ziwei)
│   │   ├── liuyao/             # 六爻 (Liuyao)
│   │   ├── meihua/             # 梅花易数 (Meihua)
│   │   ├── daliuren/           # 大六壬 (Daliuren)
│   │   └── qimen/              # 奇门遁甲 (Qimen)
│   ├── output/                 # Text renderers (Markdown output)
│   ├── shared/                 # Types, logger
│   └── utils/                  # Time normalization, age calculation
└── examples/                   # Usage examples
```

## Commands

| Action | Command |
|--------|---------|
| Install deps | `npm install` |
| Build | `npm run build` |
| Run example | `npx tsx examples/bazi-example.ts` |
| Run all examples | `npx tsx examples/all-systems.ts` |

## Architecture Rules

1. **Entry point is `src/index.ts`** — all public functions are exported from here
2. **Each service is stateless** — `new BaziService()` can be reused across calls
3. **Text renderers are pure functions** — take data, return Markdown string
4. **No side effects** — no file I/O, no network, no process.env in calculation code
5. **`normalizeBirthInfo()`** must be called before passing dates to services — handles lunar-to-solar conversion

## Adding a New Divination System

1. Create `src/mingpan/services/<name>/` with:
   - `<Name>Service.ts` — main service class with `calculate()` method
   - `types.ts` — input/output types
   - `calculators/` — individual calculation modules
   - `data/` — static lookup tables
2. Create `src/mingpan/output/<name>TextRenderer.ts` — Markdown renderer
3. Add `calculate<Name>()` function to `src/index.ts`
4. Export the service class from `src/index.ts`

## Code Style

- Use `const` by default, `let` only when reassignment is needed
- Async functions only for bazi and ziwei (they use async iztro internals)
- All other services are synchronous
- Types should be explicit (no `any` in public API)
- Comments in Chinese for domain-specific terms (十神, 干支, etc.)
- Comments in English for technical code

## Key Patterns

- **Service pattern**: Each system has a `Service` class with a `calculate(input)` method
- **Calculator pattern**: Complex calculations are decomposed into small calculator classes
- **Analyzer pattern** (bazi only): Post-processing analyzers enrich the base result
- **Renderer pattern**: Separate text renderers produce Markdown from structured data
