# Federation Embassy

- **Type:** Building
- **ID:** `holding_embassy_fed`
- **Listed in:** [Buildings > Government](https://www.stnewhorizons.org/ai/buildings/groups/government.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_embassy_fed](https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_embassy_fed)

## Properties

- **Category:** Government (`government`)
- **Build Time:** 480 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Icon:** `building_embassy_capital_2`
- **File:** `STH_overlord_holdings.txt`

## Description

Overlord Building Managing the many voices within the Federation requires the careful services from the Federation ambassadorial teams to ensure the member worlds views are heard across the Federation. This building is equivalent to a level 1 Overlord Building.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Holdings
- **Cost:**
  - +400 Minerals
- **Upkeep:**
  - +2 Energy Credits

## Jobs provided (3)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Politician](https://www.stnewhorizons.org/ai/jobs/politician.md) (`politician`): +100 (planet modifier)
- [Ambassador](https://www.stnewhorizons.org/ai/jobs/ambassador.md) (`ambassador`): +100 (planet modifier)
- [Federation Ambassador](https://www.stnewhorizons.org/ai/jobs/overlord_fed_ambassador.md) (`overlord_fed_ambassador`): +100 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -2

## Modifiers

- **Planet Modifier:**
  - +100 Politician Jobs
  - +100 Ambassador Jobs
- **Country Modifier:**
  - +1 Envoys
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner -> The overlord exists
    - **The owner -> The overlord:**
      - Is not a Gestalt Consciousness
  - +100 Overlord Fed Ambassador Jobs
  - +0.05 Happiness
  - +20 Stability

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner -> The overlord exists
- **The owner -> The overlord:**
  - Is an Earth story empire OR Country flag *"united_federation_of_planets"* is set
  - **None of these:**
    - Country flag *"terran_empire"* is set
    - Country flag *"confederacy_of_earth"* is set

## Allow

Conditions that must be met to build it (`allow`):

- The planet exists
- **The planet:**
  - Is the capital world

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
