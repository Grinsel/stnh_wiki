# Grow and Mature

- **Type:** Megastructure
- **ID:** `behemoth_chrysalis_big_hatch`
- **Listed in:** [Megastructures > Vanilla megastructures (hidden by default on the wiki page)](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=behemoth_chrysalis_big_hatch](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=behemoth_chrysalis_big_hatch)

## Description

Initiate the birth of a new Behemoth.

## Stats

- **Origin:** Vanilla Stellaris definition (hidden on the wiki page unless "Show unused" is on)
- **Build Time:** 1080 days
- **Entity:** `kaiju_01_big_egg_entity`
- **Construction entity:** `kaiju_01_big_egg_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_behemoth_egg_background`
- **File:** `21_behemoth_egg.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +125000 Food

## Possible (conditions to build)

- *Never*

## On Build Complete (what happens when finished)

- **The source's source:**
  - Remember this as target *"behemoth_chrysalis"*
- **If the following is true:**
  - **The source:**
    - Country type is **Behemoth Hatchling**
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"behemoth_victory"* is set
    - Remember this as target *"behemoth_owner"*
- **Otherwise:**
  - **The source:**
    - Set country flag *"behemoth_egg_hatched"*
    - Remember this as target *"behemoth_owner"*
- **The source's source -> The planet:**
  - Remove planet flag *"has_megastructure"*
  - Remember this as target *"target_planet"*

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `behemoth_egg_hatched`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
