# Argus Substructure

- **Type:** Megastructure
- **ID:** `argus_build_stage`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=argus_build_stage](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=argus_build_stage)

## Description

The underlying substructure of antennae clusters that make up the array.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 1800 days
- **Entity:** `argus_array_entity`
- **Construction entity:** `argus_array_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_construction_background`
- **File:** `STH_argus.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +250 Unity
- **Upkeep:**
  - +5 Energy Credits

## Potential (when it appears as an option)

- **Not:** Country flag *"built_argus_array"* is set
- Has researched **Subspace Radio Telescope Array**

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From
- **None of the following:**
  - **Any System Planet:**
    - **Is Surveyed:**
      - Who: Prev.From
      - Status: **no**
- **The source:**
  - **Not:** Country flag *"built_argus_array"* is set

## On Build Complete (what happens when finished)

- Set star flag *"argus_built"*
- **The source:**
  - Remember this as target *"owner"*
- Remember this as target *"solar_system"*
- **The source:**
  - Set country flag *"built_argus_array"*

## 3D Model

The wiki page has a 3D model viewer for this megastructure, with these faction variants:

- `generic`

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `argus_built`
- `built_argus_array`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
