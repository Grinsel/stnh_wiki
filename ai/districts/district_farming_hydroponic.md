# Hydroponics District

- **Type:** District
- **ID:** `district_farming_hydroponic`
- **Listed in:** [Districts](https://www.stnewhorizons.org/ai/districts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=districts&select=district_farming_hydroponic](https://www.stnewhorizons.org/economy.html?tab=districts&select=district_farming_hydroponic)

## Properties

- **Build Time:** 480 days
- **Capped by Modifier:** No
- **Minimum for deposits on planet:** 3
- **File:** `sth_02_farming_districts.txt`

## Description

Growing plants in the absence of soil with the help of hydroponics.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Agricultural District
- **Cost:**
  - +200 Minerals
- **Upkeep:**
  - +1 Energy Credits
- **Produces:**
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Has researched **Advanced Hydroponics**
  - +3 Food

## Resource links

How this district appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Food](https://www.stnewhorizons.org/ai/resources/food.md) (`food`) +3
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -1
- **Modifies resources (1):**
  - +5% Output of [Food](https://www.stnewhorizons.org/ai/resources/food.md) (`food`) (`planet_farmers_food_produces_mult`, planet modifier)

## Modifiers

- **Planet Modifier:**
  - +0.02 Habitability
  - +100 Housing
  - +5% Food from Farmers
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
  - Uses Hydroponics Farm District: **yes**
- Is M Class: **no**
- Is Artificial Planet: OR Is Voth Ark Or City Ship: OR Has Standard Farm District: OR Has Carrier Flag: Ar558
- **None of these:**
  - Is Voth Ark Or City Ship: **yes**

---

[Districts index](https://www.stnewhorizons.org/ai/districts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
