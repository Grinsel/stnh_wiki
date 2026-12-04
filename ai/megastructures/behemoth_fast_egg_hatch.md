# Hatch the Egg

- **Type:** Megastructure
- **ID:** `behemoth_fast_egg_hatch`
- **Listed in:** [Megastructures > Vanilla megastructures (hidden by default on the wiki page)](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=behemoth_fast_egg_hatch](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=behemoth_fast_egg_hatch)

## Description

Initiate the birth of a small fleet () of biological ships.

The ships hatched depends on our Egg Development Policy.

## Stats

- **Origin:** Vanilla Stellaris definition (hidden on the wiki page unless "Show unused" is on)
- **Build Time:** 180 days
- **Entity:** `kaiju_01_egg_entity`
- **Construction entity:** `kaiju_01_egg_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_behemoth_egg_background`
- **File:** `21_behemoth_egg.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +10000 Food

## Potential (when it appears as an option)

- **The owner:**
  - Country flag *"behemoth_fast_egg"* is set

## On Build Complete (what happens when finished)

- **The source:**
  - Set country flag *"behemoth_egg_hatched"*
  - Remember this as target *"behemoth_parent_country"*
- **The source's source -> The planet:**
  - Remove planet flag *"has_megastructure"*
  - Remember this as target *"target_planet"*
- Remove Megastructure: Fromfrom

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `behemoth_egg_hatched`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
