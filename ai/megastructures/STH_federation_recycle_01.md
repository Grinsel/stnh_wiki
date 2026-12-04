# Starfleet Surplus Depot

- **Type:** Megastructure
- **ID:** `STH_federation_recycle_01`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_federation_recycle_01](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_federation_recycle_01)

## Description

A facility dedicated to recycling and reclaiming materials from decommissioned Starships.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 2200 days
- **Entity:** `federation_recycle_station_01_entity`
- **Construction entity:** `federation_recycle_station_01_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_fed_recycle_background`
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

- Is Earth Or Ufp Story Empire: **yes**
- Has researched **Large Scale Space Manufacturing**

## Possible (conditions to build)

- starbase exists
- *(On fail) \[object Object\],\[object Object\]*
- *(On fail) \[object Object\],\[object Object\]*
- *(On fail) \[object Object\],\[object Object\]*

Raw data (game script form) of the entries shown above as "[object Object]" (the wiki's readable view cannot display these values):

```text
custom_tooltip_fail = {
    text = requires_inside_border
    is_inside_border = from
}
custom_tooltip_fail = {
    text = requires_no_existing_recycle
    NOR = {
        has_megastructure = STH_federation_recycle_01
        has_megastructure = STH_federation_recycle_02
    }
}
custom_tooltip_fail = {
    text = requires_no_existing_recycle
    from = {
        NOR = {
            has_megastructure = STH_federation_recycle_01
            has_megastructure = STH_federation_recycle_02
        }
    }
}
```

## On Build Complete (what happens when finished)

- **The source:**
  - Remember this as target *"owner"*
- Remember this as target *"solar_system"*
- **The source:**
  - Set country flag *"recycle_station_built_01"*

## Upgrade chain and stages

The data has no explicit "upgrade from" link for this entry; these relations are read from its IDs and effects:

- Same series (`STH_federation_recycle_N`, usually the construction stages in order): **this entry** (`STH_federation_recycle_01`) -> [Starfleet Fleet Surplus Yard](https://www.stnewhorizons.org/ai/megastructures/STH_federation_recycle_02.md) (`STH_federation_recycle_02`)

## 3D Model

The wiki page has a 3D model viewer for this megastructure, with these faction variants:

- `generic`

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `recycle_station_built_01`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
