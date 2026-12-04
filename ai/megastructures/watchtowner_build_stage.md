# Watchtower-Class Station Construction

- **Type:** Megastructure
- **ID:** `watchtowner_build_stage`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=watchtowner_build_stage](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=watchtowner_build_stage)

## Description

The underlying substructure of the station that once completed will form a Watchtower Class Station.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 2200 days
- **Entity:** `federation_vanguard_station_entity`
- **Construction entity:** `federation_vanguard_station_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_construction_background`
- **File:** `STH_watchtower.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +2500 Duranium Plates
  - +300 Unity
- **Upkeep:**
  - +5 Energy Credits

## Potential (when it appears as an option)

- *Never*
- Has Active Tradition: The Art of Observation

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From
- **None of the following:**
  - **Any System Planet:**
    - **Is Surveyed:**
      - Who: Prev.From
      - Status: **no**
- **The source:**
  - **Not:** Country flag *"built_watchtowner_array"* is set

## On Build Complete (what happens when finished)

- Set star flag *"watchtowner_built"*
- **The source:**
  - Remember this as target *"owner"*
- Remember this as target *"solar_system"*
- **The source:**
  - Set country flag *"built_watchtowner_array"*
- **The source's source -> The planet:**
  - Set Carrier Flag: Has Megastructure
  - Apply modifier **"Has Megastructure"** for -1 days

## 3D Model

The wiki page has a 3D model viewer for this megastructure, with these faction variants:

- `generic`

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `built_watchtowner_array`
- `watchtowner_built`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
