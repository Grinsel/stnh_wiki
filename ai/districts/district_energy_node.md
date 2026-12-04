# Energy Node

- **Type:** District
- **ID:** `district_energy_node`
- **Listed in:** [Districts](https://www.stnewhorizons.org/ai/districts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=districts&select=district_energy_node](https://www.stnewhorizons.org/economy.html?tab=districts&select=district_energy_node)

## Properties

- **Build Time:** 480 days
- **Capped by Modifier:** No
- **Minimum for deposits on planet:** 3
- **File:** `sth_04_energy_districts.txt`

## Description

Vast nodes allow for unprecedented energy production and storage.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Commercial District
- **Cost:**
  - +100 Minerals
- **Upkeep:**
  - +1 Minerals
- **Produces:**
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Has researched **Calabi-Yau Manifold Manipulations**
  - +5 Energy Credits

## Jobs provided (1)

Job slots this district adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Technician Drone](https://www.stnewhorizons.org/ai/jobs/technician_drone.md) (`technician_drone`): +200 (triggered planet modifier, only while its condition is met)

## Resource links

How this district appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) +5
- **Upkeep:** [Minerals](https://www.stnewhorizons.org/ai/resources/minerals.md) (`minerals`) -1

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Has a drone authority
  - **Modifier:**
    - +200 Technician Drone Jobs

## Potential

Conditions for the district to be available on a planet (`potential`):

- The owner exists
- **The owner:**
  - Has a drone authority OR Is Undine Empire: OR Is Assimilator Tech:

---

[Districts index](https://www.stnewhorizons.org/ai/districts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
