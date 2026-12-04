# Analysis District

- **Type:** District
- **ID:** `district_farming_nanites`
- **Listed in:** [Districts](https://www.stnewhorizons.org/ai/districts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=districts&select=district_farming_nanites](https://www.stnewhorizons.org/economy.html?tab=districts&select=district_farming_nanites)

## Properties

- **Build Time:** 480 days
- **Capped by Modifier:** No
- **Minimum for deposits on planet:** 3
- **File:** `sth_02_farming_districts.txt`

## Description

Large computer banks make up the analysis node.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Districts
- **Cost:**
  - +100 Minerals
  - +50 Supplies
- **Upkeep:**
  - +1 Energy Credits
- **Produces:**
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Has researched **Atmospheric Nanite Dispersal**
  - +3 Supplies

## Jobs provided (1)

Job slots this district adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Nanite Harvester](https://www.stnewhorizons.org/ai/jobs/nanite_drone.md) (`nanite_drone`): +100 (planet modifier)

## Resource links

How this district appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) +3
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -1

## Modifiers

- **Planet Modifier:**
  - +100 Nanite Drone Jobs
  - +100 Housing

## Potential

Conditions for the district to be available on a planet (`potential`):

- The owner exists
- **The owner:**
  - Is Assimilator Tech: **yes**
- Uses District Set: Borg
- Is Assimilated Planet: OR Is Borg Habitat Planet:

---

[Districts index](https://www.stnewhorizons.org/ai/districts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
