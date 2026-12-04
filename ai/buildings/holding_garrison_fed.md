# Starfleet Garrison

- **Type:** Building
- **ID:** `holding_garrison_fed`
- **Listed in:** [Buildings > Army](https://www.stnewhorizons.org/ai/buildings/groups/army.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_garrison_fed](https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_garrison_fed)

## Properties

- **Category:** Army (`army`)
- **Build Time:** 360 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Icon:** `building_naval_HQ_starfleet`
- **File:** `STH_overlord_holdings.txt`

## Description

Overlord Building To join the Federation is to place trust in the protection of Starfleet. This local garrison ensures all Federation citizens feel the protective arm of Starfleet. This building is equivalent to a level 1 Overlord Building.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Holdings
- **Cost:**
  - +400 Minerals
- **Upkeep:**
  - +2 Energy Credits

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -2

## Modifiers

- **Planet Modifier:**
  - -20 Crime
  - +0.5 Monthly Loyalty
  - +0.05 Happiness
  - +5 Stability
  - +1 Defense Armies
- **Triggered Planet Modifier:**
  - **Potential:**
    - **Overlord Has Num Armies On Planet:**
      - +1 NUM
  - **Modifier:**
    - -10 Crime
    - +0.25 Monthly Loyalty

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner -> The overlord exists
- **The owner -> The overlord:**
  - Is an Earth story empire OR Country flag *"united_federation_of_planets"* is set
  - **None of these:**
    - Country flag *"terran_empire"* is set
    - Country flag *"confederacy_of_earth"* is set

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
