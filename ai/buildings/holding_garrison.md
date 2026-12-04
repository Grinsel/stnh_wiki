# Overlord Garrison

- **Type:** Building
- **ID:** `holding_garrison`
- **Listed in:** [Buildings > Army](https://www.stnewhorizons.org/ai/buildings/groups/army.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_garrison](https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_garrison)

## Properties

- **Category:** Army (`army`)
- **Build Time:** 360 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Icon:** `holding_overlord_garrison`
- **File:** `15_overlord_holdings.txt`

## Description

A garrison established to oversee the local enforcers, occasionally reinforced by military battalions in more dire circumstances.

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
  - -10 Crime
  - +0.25 Monthly Loyalty
- **Triggered Planet Modifier:**
  - **Potential:**
    - **Overlord Has Num Armies On Planet:**
      - +1 NUM
  - **Modifier:**
    - -10 Crime
    - -0.05 Happiness
    - +0.25 Monthly Loyalty

## Potential

Conditions for the building to appear in the build list (`potential`):

- Requires Overlord DLC
- The planet -> The owner exists
- **The planet -> The owner:**
  - **None of these:**
    - Is an Earth story empire
    - Country flag *"united_federation_of_planets"* is set
    - Country flag *"klingon_empire"* is set
- The owner -> The overlord exists
- **The owner -> The overlord:**
  - **None of these:**
    - Is an Earth story empire
    - Country flag *"united_federation_of_planets"* is set
    - Country flag *"klingon_empire"* is set

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
