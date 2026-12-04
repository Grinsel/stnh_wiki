# Daystrom Foundation

- **Type:** Megastructure
- **ID:** `daystrom_build_stage`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=daystrom_build_stage](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=daystrom_build_stage)

## Description

The underlying substructure of the station that will contain the field emitters necessary for the creation of the Daystrom Station.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 1701 days
- **Entity:** `federation_daystrom_station_entity`
- **Construction entity:** `federation_daystrom_station_construction_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_construction_background`
- **File:** `STH_daystrom_station.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +1250 Duranium Plates
- **Upkeep:**
  - +5 Energy Credits
  - +2 Influence

## Potential (when it appears as an option)

- Is Tng Era: OR Has researched **High Security Black Site**
- Is Earth Or Ufp Story Empire: **yes**

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From
- **None of the following:**
  - **Any System Planet:**
    - **Is Surveyed:**
      - Who: Prev.From
      - Status: **no**
- **The source:**
  - **Not:** Country flag *"built_daystrom_station"* is set
- *(On fail) \[object Object\],\[object Object\]*

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip_fail = {
    text = requires_no_existing_daystrom
    from = {
        NOR = {
            has_megastructure = daystrom_build_stage
            has_megastructure = daystrom_build_complete
        }
    }
}
```

## On Build Complete (what happens when finished)

- Set star flag *"daystrom_station_built"*
- **The source:**
  - Remember this as target *"owner"*
- Remember this as target *"solar_system"*
- **The source:**
  - Set country flag *"built_daystrom_station"*

## 3D Model

The wiki page has a 3D model viewer for this megastructure, with these faction variants:

- `generic`

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `built_daystrom_station`
- `daystrom_station_built`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
