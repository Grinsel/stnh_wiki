# Galactic Forum II

- **Type:** Megastructure
- **ID:** `galactic_forum_2`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=galactic_forum_2](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=galactic_forum_2)

## Description

A meeting place for galactic powers, increasing immigration attraction and global opinion of us.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 2700 days
- **Entity:** `starbase_001_entity`
- **Construction entity:** `starbase_001_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_galactic_forum_background`
- **File:** `STH_forum.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +4000 Duranium Plates
- **Upkeep:**
  - +25 Energy Credits

## Modifiers (effects while it exists)

- **Country Modifier:**
  - +5 Base Intel

## Potential (when it appears as an option)

- **Not:** Is an Assimilator empire

## On Build Complete (what happens when finished)

- Set star flag *"galactic_forum_built"*
- **If the following is true:**
  - **The source's source -> The planet:**
    - Has Carrier Flag: Sol Neptune OR Has Carrier Flag: Sol Juno OR Has Carrier Flag: Sol Uranus OR Has Carrier Flag: Sol Pluto
- **Then do:**
  - **The source's source:**
    - Rename to **"Starbase 1"**

## Upgrade chain and stages

The data has no explicit "upgrade from" link for this entry; these relations are read from its IDs and effects:

- Same series (`galactic_forum_N`, usually the construction stages in order): [Galactic Forum](https://www.stnewhorizons.org/ai/megastructures/galactic_forum_1.md) (`galactic_forum_1`) -> **this entry** (`galactic_forum_2`)

## 3D Model

The wiki page has a 3D model viewer for this megastructure, with these faction variants:

- `generic`

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `galactic_forum_built`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
