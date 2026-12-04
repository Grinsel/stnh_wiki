# Unicomplex

- **Type:** Megastructure
- **ID:** `STH_unicomplex`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_unicomplex](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_unicomplex)

## Description

A Unicomplex is a vast Borg complex composed of thousands of connected structures and hubs spanning at least 600 square kilometres,as well as trillions of Borg Drones and hundreds of Borg Ships.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 1440 days
- **Entity:** `borg_01_unicomplex_entity`
- **Construction entity:** `unimatrix_ambience_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_construction_background`
- **File:** `STH_unicomplex.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +1000 Minerals
  - +500 Alloys
  - +20 Unity

## Potential (when it appears as an option)

- Is Assimilator Tech: **yes**

## Possible (conditions to build)

- starbase exists
- *(On fail) \[object Object\],\[object Object\]*
- **Count System Planet:**
  - **Where:**
    - Is Star: **yes**
  - Count: fewer than 2
- **None of the following:**
  - **Any System Planet:**
    - **Is Surveyed:**
      - Who: Prev.From
      - Status: **no**
- **None of the following:**
  - **Any System Planet:**
    - Is a colony
- **Not:** Star class is **Black Hole**
- **Not:** Has Any Megastructure:
- **The source:**
  - **Any one of:**
    - **Not all of these:**
      - **Not:** Has Active Tradition: Mass Interlink Signaling Arrays
      - Set variable *"unicomplex_count"* = \[object Object\]
    - Is AI-controlled
  - **None of the following:**
    - Set variable *"unicomplex_count"* = \[object Object\]

Raw data (game script form) of the entries shown above as "[object Object]" (the wiki's readable view cannot display these values):

```text
custom_tooltip_fail = {
    text = requires_inside_border
    is_inside_border = from
}
custom_tooltip = {
    fail_text = requires_no_more_unicomplex
    from = {
        OR = {
            NAND = {
                NOT = {
                    has_active_tradition = tr_connectivity_borg_4
                }
                check_variable = {
                    which = unicomplex_count
                    value > 0
                }
            }
            is_ai = yes
        }
        NOT = {
            check_variable = {
                which = unicomplex_count
                value > 2
            }
        }
    }
}
```

## On Build Complete (what happens when finished)

- **Every System Planet:**
  - **Where:**
    - Is Star: **no**
  - Remove planet: yes
- **Every System Planet:**
  - **Where:**
    - Is Star: **yes**
  - Change Pc: Deep Space
- **If the following is true:**
  - **Not:** starbase exists
- **Then do:**
  - **Create Starbase:**
    - Owner: From
    - Size: Starbase (Level I)
    - Module: Shipyard
- **Otherwise:**
  - **Starbase:**
    - Transfer ownership to: The source
- Remove Megastructure: Fromfrom
- Set star flag *"ring_world_built"*
- **Spawn Megastructure:**
  - Name: Unicomplex
  - Type: Unicomplex Section
  - +0 Orbit Angle
  - +100 Orbit Distance
  - Owner: From
  - Graphical Culture: Fromfrom
  - Planet: Solar System.Star
- **The source:**
  - Set variable *"unicomplex_count"* = 1

## 3D Model

The wiki page has a 3D model viewer for this megastructure, with these faction variants:

- `generic`

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `ring_world_built`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
