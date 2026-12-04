# Chromodynamic Core Production District

- **Type:** District
- **ID:** `district_farming_CPM`
- **Listed in:** [Districts](https://www.stnewhorizons.org/ai/districts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=districts&select=district_farming_CPM](https://www.stnewhorizons.org/economy.html?tab=districts&select=district_farming_CPM)

## Properties

- **Build Time:** 480 days
- **Capped by Modifier:** No
- **Minimum for deposits on planet:** 3
- **File:** `sth_02_farming_districts.txt`

## Description

The production of Chromodynamic Power Cores is focused within these districts, with all industries dedicated to the sole production of CPMs.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Districts
- **Cost:**
  - +100 Minerals
  - +50 Supplies
- **Upkeep:**
  - +1 Supplies
- **Produces:**
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Has researched **Self-Regenerating Modules**
  - +3 Supplies

## Resource links

How this district appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) +3
- **Upkeep:** [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) -1
- **Modifies resources (1):**
  - +5% Output of [Food](https://www.stnewhorizons.org/ai/resources/food.md) (`food`) (`planet_farmers_food_produces_mult`, planet modifier)

## Modifiers

- **Planet Modifier:**
  - +5% Artisans Production
  - +5% Food from Farmers
  - +5% Pop Assembly Speed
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
  - Is a Machine Empire

---

[Districts index](https://www.stnewhorizons.org/ai/districts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
