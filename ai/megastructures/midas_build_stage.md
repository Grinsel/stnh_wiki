# MIDAS Substructure

- **Type:** Megastructure
- **ID:** `midas_build_stage`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=midas_build_stage](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=midas_build_stage)

## Description

The underlying substructure of antennae clusters that make up the array.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 2200 days
- **Entity:** `midas_core_entity`
- **Construction entity:** `midas_core_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_construction_background`
- **File:** `STH_midas.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +1250 Duranium Plates
- **Upkeep:**
  - +5 Energy Credits

## Potential (when it appears as an option)

- **Not:** Country flag *"built_midas_array"* is set
- Has researched **Interdimensional Communication Array System** OR Is Tng Era:

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From
- **None of the following:**
  - **Any System Planet:**
    - **Is Surveyed:**
      - Who: Prev.From
      - Status: **no**
- **The source:**
  - **Not:** Country flag *"built_midas_array"* is set

## On Build Complete (what happens when finished)

- Set star flag *"midas_built"*
- **The source:**
  - Remember this as target *"owner"*
- Remember this as target *"solar_system"*
- **The source:**
  - Set country flag *"built_midas_array"*

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `built_midas_array`
- `midas_built`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
