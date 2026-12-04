# Automated Nano Recompilation Matrix

- **Type:** Megastructure
- **ID:** `STH_borg_recycle_01`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_borg_recycle_01](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_borg_recycle_01)

## Description

Borg Space units are broken down to their construal parts for redistribution within the collective.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 2200 days
- **Entity:** `borg_recycle_station_01_entity`
- **Construction entity:** `borg_recycle_station_01_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_recycle_background`
- **File:** `STH_recycle.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +2500 Duranium Plates
  - +300 Unity
  - +5000 Alloys
- **Upkeep:**
  - +5 Energy Credits
- **Produces:**
  - +5 Minerals
  - +5 Alloys
  - +2 Dilithium
  - +1 Duranium Plates
  - +2 Deuterium

## Potential (when it appears as an option)

- Is Borg Empire: **yes**
- Has researched **Large Scale Space Manufacturing**

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From
- **None of the following:**
  - **Any System Planet:**
    - **Is Surveyed:**
      - Who: Prev.From
      - Status: **no**
- **None of these:**
  - Has Megastructure: Automated Nano Recompilation Matrix
  - Has Megastructure: Automated Nano Recompilation Complex
- **The source:**
  - **None of these:**
    - Has Megastructure: Automated Nano Recompilation Matrix
    - Has Megastructure: Automated Nano Recompilation Complex

## On Build Complete (what happens when finished)

- **The source:**
  - Remember this as target *"owner"*
- Remember this as target *"solar_system"*
- **The source:**
  - Set country flag *"recycle_station_built_01"*

## Upgrade chain and stages

The data has no explicit "upgrade from" link for this entry; these relations are read from its IDs and effects:

- Same series (`STH_borg_recycle_N`, usually the construction stages in order): **this entry** (`STH_borg_recycle_01`) -> [Automated Nano Recompilation Complex](https://www.stnewhorizons.org/ai/megastructures/STH_borg_recycle_02.md) (`STH_borg_recycle_02`)

## 3D Model

The wiki page has a 3D model viewer for this megastructure, with these faction variants:

- `generic`

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `recycle_station_built_01`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
