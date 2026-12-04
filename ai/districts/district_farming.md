# Agricultural District

- **Type:** District
- **ID:** `district_farming`
- **Listed in:** [Districts](https://www.stnewhorizons.org/ai/districts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=districts&select=district_farming](https://www.stnewhorizons.org/economy.html?tab=districts&select=district_farming)

## Properties

- **Build Time:** 240 days
- **Capped by Modifier:** No
- **Minimum for deposits on planet:** 3
- **File:** `sth_02_farming_districts.txt`

## Description

Zoned for farming, these districts provide food.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Districts
- **Cost:**
  - +200 Minerals
- **Upkeep:**
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Is player-controlled
  - +1 Water-Ice
- **Produces:**
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Has researched **Advanced Hydroponics**
  - +3 Food

## Resource links

How this district appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Food](https://www.stnewhorizons.org/ai/resources/food.md) (`food`) +3
- **Upkeep:** [Water-Ice](https://www.stnewhorizons.org/ai/resources/sr_water.md) (`sr_water`) -1
- **Modifies resources (1):**
  - +5% Output of [Food](https://www.stnewhorizons.org/ai/resources/food.md) (`food`) (`planet_farmers_food_produces_mult`, planet modifier)

## Modifiers

- **Planet Modifier:**
  - +5% Food from Farmers
  - +0.02 Habitability
  - +100 Housing
- **Triggered Planet Modifier:**
  - **Modifier:**
    - +100% Food from Farmers
  - Mult: Planet.Modifier:District Farming Food Mult

## Potential

Conditions for the district to be available on a planet (`potential`):

- The owner exists
- **The owner:**
  - Is not a Machine Empire
  - Is Assimilator Tech: **no**
  - Is Undine Empire: **no**
  - Uses Farmer Hunter: **no**
- **Any one of:**
  - Planet class is **Class M-O (Temperate)**
  - Planet class is **Class M-P (Polar)**
  - Planet class is **Class M-H (Torrid)**
  - Planet class is **Class M (Alpine)**
  - Planet class is **Class O (Pelagic)**
  - Planet class is **Class M (Gaia)**
- **Any one of:**
  - **All of:**
    - The owner exists
    - **The owner:**
      - Is AI-controlled
    - **Not:** Planet class is **The Great Link**
  - **None of these:**
    - Has active modifier **Forge**
    - Has active modifier **Commercial World**
    - Has active modifier **Fortress World**
    - Planet class is **The Great Link**
    - Planet class is **Arkship**

---

[Districts index](https://www.stnewhorizons.org/ai/districts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
