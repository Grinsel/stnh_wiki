# Hunting Ground

- **Type:** District
- **ID:** `district_farming_hunting`
- **Listed in:** [Districts](https://www.stnewhorizons.org/ai/districts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=districts&select=district_farming_hunting](https://www.stnewhorizons.org/economy.html?tab=districts&select=district_farming_hunting)

## Properties

- **Build Time:** 480 days
- **Capped by Modifier:** No
- **Minimum for deposits on planet:** 3
- **File:** `sth_02_farming_districts.txt`

## Description

Filled with prey, these hunting grounds allow hunters to hone their skills and provide a food source at the same time.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Agricultural District
- **Cost:**
  - +200 Minerals
- **Upkeep:**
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
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Has valid civic: **Agrarian Idyll**
  - **Modifier:**
    - +100 Housing

## Potential

Conditions for the district to be available on a planet (`potential`):

- The owner exists
- **The owner:**
  - Uses Farmer Hunter: **yes**
- Is M Class: **yes**
- Has Standard Farm District: **yes**

---

[Districts index](https://www.stnewhorizons.org/ai/districts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
