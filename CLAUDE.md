# ASCII Tycoon — guide for Claude Code

An entrepreneur clicker/idle game in the browser. It starts as black-and-white
ASCII and is meant to **grow over time** — both the empire *and* the interface
(buying "UI upgrades" is part of the game). **This project is meant to be changed
over time by its owner working with you (Claude Code).** Explain changes in plain
language and make small, safe additions.

No personal data lives here — it's a game — so the repo is fine to make public.

## The one rule that keeps everything clean

**The engine is pure TypeScript; the UI only reads snapshots.**

- `src/engine/**` must never import Svelte or touch the DOM (`window`, `document`,
  `localStorage`, `requestAnimationFrame`). It's the deterministic "brain" and it's
  unit-tested. Browser-only code lives in `src/store/game.svelte.ts` and `src/ui/`.
- The UI never holds game logic or `Decimal`s. It reads `view` (a reactive object
  of pre-formatted strings) from the store and calls actions (`doClick`, `buyOne`,
  `hire`, `buyUpgrade`, …).

Keeping this separation is what lets the ASCII view become an isometric "Habbo"
city later as a **swap, not a rewrite** (see `src/render/Renderer.ts`).

## Map

```
src/
  engine/
    types.ts        all the core types
    num.ts          Decimal helper D() + money formatters
    businesses.ts   << add a business here (data only)
    upgrades.ts     << add an upgrade here (data only)
    state.ts        initial state + SAVE_VERSION
    engine.ts       the simulation: tick(), click(), buyUnit(), hireManager(), buyRental(), buyUpgrade()
    city.ts         city layout (spiral) + real-estate config & tiers
    resources.ts    material definitions (wood, ore, planks, metal, goods)
    facilities.ts   << add a factory/extractor here (data only)
    contracts.ts    contract generation + resource values
    market.ts       tradeable instruments (stocks/fx) + price simulation
    finance.ts      savings/loan rates + bond products
    save.ts         serialize/deserialize + localStorage wrappers
    offline.ts      "while you were away" earnings
    *.test.ts       Vitest unit tests
  store/game.svelte.ts   tick loop + the reactive `view` snapshot + all actions
  ui/             full-screen city (CityView: ASCII/IsoCity) + draggable FloatingWindow panels from clicking buildings
  render/         Renderer interface (the iso renderer itself lives in ui/IsoCity.svelte)
  theme/          UI theme tiers (color sets)
```

## How to add content (the common case)

**A new business:** add one entry to `BUSINESS_DEFS` in `engine/businesses.ts`
(`id`, `name`, `glyph`, costs, `baseRevenue`, `cycleTime`, `managerCost`). That's
it — it appears in the UI, gets buy/hire buttons, and a full set of revenue/speed
upgrades is auto-generated for it in `upgrades.ts`. Use a stable, unique `id`
(it's the save key).

**A new upgrade:** add to `CLICK_UPGRADES`, `GLOBAL_UPGRADES`, or `UI_UPGRADES` in
`engine/upgrades.ts`. Pick a stable `id`. `requires` gates when it appears.

**A new UI upgrade / theme tier:** add a `ThemeId` in `types.ts`, a
`:root[data-look='<id>']` color block in `app.css`, an entry in `theme/themes.ts`
(`dark: true` for a dark one), and a `kind: 'ui'` upgrade with
`ui: { type: 'theme', theme: '<id>' }`. The App puts `data-look="<id>"` on `<html>`.

**Menus, windows and buttons** use the shared library
[stylesheet](https://github.com/gemivnet/stylesheet) (`stylesheet/svelte` parts and
`ss-` classes). `app.css` holds only layout, the map and the looks' colors.

**A new facility:** add to `FACILITY_DEFS` in `facilities.ts` (inputs/outputs are per
owned unit, per second). Machine upgrades generate automatically. Keep producers
listed before the factories that consume them so a chain flows within one tick.

**A new job type:** extend `ContractType` in `types.ts` and add a branch in
`generateContract` (`contracts.ts`). **A new civic building / menu:** add to
`CIVIC_DEFS` in `city.ts` (it appears in the city, clickable) and add a title + content
branch for its window id in the `{#each uiState.windows}` block in `App.svelte`. Windows
are opened/closed/focused via `openMenu`/`closeMenu`/`focusMenu` in the store.

## Saves — don't break them

- Decimals are stored as strings; the rest is plain JSON (`engine/save.ts`).
- `deserialize()` merges saved data **onto a fresh `initialState()`**, so adding
  new businesses/upgrades is automatically backward-compatible — old saves just
  default the new things in. **Adding content never needs a version bump.**
- Never repurpose the meaning of an existing saved field. If you must change the
  save *shape*, bump `SAVE_VERSION` in `state.ts` and migrate inside
  `deserialize()`.

## Numbers

- All money/resources are `Decimal` (break_infinity.js). Build them with `D(...)`
  from `engine/num.ts`; never use a raw JS `number` for cash.
- Display via `formatMoney` / `formatRate`. The abbreviated `1.2K / 3.4M` style is
  gated behind the `ui.abbreviate` flag (the "Hire an Accountant" upgrade).
- Unit *counts* are plain numbers (they stay small) — that's fine.

## Balancing knobs

Costs and rates live entirely in `businesses.ts` / `upgrades.ts`. The cost curve is
`baseCost × costGrowth^owned`; passive income is `revenue ÷ cycleTime`; offline is
capped in `offline.ts` (`MAX_OFFLINE_SECONDS`). Real-estate prices, rent, and the
city tiers + housing **density** live in `city.ts` (`REAL_ESTATE`, `CITY_TIERS`,
`DENSITY_*`); factory recipes/costs in `facilities.ts`; resource sell + contract values
in `resources.ts` (`RESOURCE_VALUE`); finance rates/products in `finance.ts`
(`SAVINGS_APR`, `LOAN_APR`, `GAME_YEAR`, `BOND_PRODUCTS`) and instruments in `market.ts`.
Tune there — no engine changes.

## Working on it

- `npm run dev` to play locally; `npm test` for the engine; `npm run check` to
  type-check; `npm run format` before committing.
- **Always add/adjust a Vitest test** when you change engine math (`engine/*.test.ts`).
- Commits use **gitmoji** prefixes (`✨` feature, `🐛` fix, `💄` UI, `📝` docs,
  `♻️` refactor). Small, focused commits. License is **AGPL-3.0-only**.

## Roadmap (where new systems go)

1. ✅ **City & real-estate** — `engine/city.ts` (spiral layout + tiers) and
   `ui/CityMap.svelte`; buy property for rent, Hamlet → Metropolis.
2. ✅ **Production** — `facilities.ts` + `contracts.ts`; raw materials → factories →
   goods → contracts you choose, in the Industry tab.
3. ✅ **Finance** — `market.ts` + `finance.ts`: savings, loans, bonds, and a live
   stock/FX market (prices move online only). UI in the Finance tab.
4. ✅ **Isometric UI** — `ui/IsoCity.svelte` draws the city as an isometric canvas,
   unlocked by the `ui_iso` upgrade; `CityView` toggles ASCII <-> isometric.

All four roadmap pillars are in. Future ideas: prestige/reset, achievements, and
animated isometric characters.
