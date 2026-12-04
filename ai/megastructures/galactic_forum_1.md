# Galactic Forum

- **Type:** Megastructure
- **ID:** `galactic_forum_1`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=galactic_forum_1](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=galactic_forum_1)

## Description

A meeting place for galactic powers, increasing immigration attraction and global opinion of us.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 900 days
- **Entity:** `starbase_001_entity`
- **Construction entity:** `starbase_001_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_construction_background`
- **File:** `STH_forum.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +250 Unity
- **Upkeep:**
  - +5 Energy Credits

## Potential (when it appears as an option)

- Has researched **Galactic Forum**

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From
- **None of the following:**
  - **Any System Planet:**
    - **Is Surveyed:**
      - Who: Prev.From
      - Status: **no**
- **The source:**
  - **Not:** Country flag *"built_galactic_forum_site"* is set

## On Build Complete (what happens when finished)

- **The source:**
  - Set country flag *"built_galactic_forum_site"*
- **If the following is true:**
  - **The source's source -> The planet:**
    - Has Carrier Flag: Sol Neptune OR Has Carrier Flag: Sol Juno OR Has Carrier Flag: Sol Uranus OR Has Carrier Flag: Sol Pluto
- **Then do:**
  - **The source's source:**
    - Rename to **"Starbase 1"**

## Upgrade chain and stages

The data has no explicit "upgrade from" link for this entry; these relations are read from its IDs and effects:

- Same series (`galactic_forum_N`, usually the construction stages in order): **this entry** (`galactic_forum_1`) -> [Galactic Forum II](https://www.stnewhorizons.org/ai/megastructures/galactic_forum_2.md) (`galactic_forum_2`)

## 3D Model

The wiki page has a 3D model viewer for this megastructure, with these faction variants:

- `generic`

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `built_galactic_forum_site`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
