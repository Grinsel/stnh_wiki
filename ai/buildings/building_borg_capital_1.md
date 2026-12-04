# Planetary Node Adjutant

- **Type:** Building
- **ID:** `building_borg_capital_1`
- **Listed in:** [Buildings > Government](https://www.stnewhorizons.org/ai/buildings/groups/government.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_borg_capital_1](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_borg_capital_1)

## Properties

- **Category:** Government (`government`)
- **Capital building:** Yes
- **Can be built:** No
- **Can be demolished:** No
- **Building sets:** `government`, `urban`
- **Icon:** `building_borg_node_1`
- **File:** `STH_capital_buildings.txt`

## Description

Capitol Building The initial processing node utilised by the Collective in order to process local drone information and maintain control. This building is equivalent to a level 1 Capital Facility.

## Prerequisites

No technology required.

## Upgrades To

- [Local Node](https://www.stnewhorizons.org/ai/buildings/building_borg_capital_2.md) (`building_borg_capital_2`)

## Upgrade chain (5 levels)

1. [Planetary Node Adjutant](https://www.stnewhorizons.org/ai/buildings/building_borg_capital_1.md) (`building_borg_capital_1`) (this building)
2. [Local Node](https://www.stnewhorizons.org/ai/buildings/building_borg_capital_2.md) (`building_borg_capital_2`)
3. [Prime Node](https://www.stnewhorizons.org/ai/buildings/building_borg_capital_3.md) (`building_borg_capital_3`)
4. [Central Node](https://www.stnewhorizons.org/ai/buildings/building_borg_capital_4.md) (`building_borg_capital_4`)
5. [Nexus Node](https://www.stnewhorizons.org/ai/buildings/building_borg_capital_5.md) (`building_borg_capital_5`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Upkeep:**
  - +1 Energy Credits

## Jobs provided (5)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Primary Adjunct](https://www.stnewhorizons.org/ai/jobs/synapse_drone_borg.md) (`synapse_drone_borg`): +100 (planet modifier)
- [Nursery Drone](https://www.stnewhorizons.org/ai/jobs/spawning_drone_borg.md) (`spawning_drone_borg`): +100 (planet modifier)
- [Secondary Adjunct](https://www.stnewhorizons.org/ai/jobs/patrol_drone_borg.md) (`patrol_drone_borg`): +100 (planet modifier)
- [Nanite Harvester](https://www.stnewhorizons.org/ai/jobs/nanite_drone.md) (`nanite_drone`): +100 (planet modifier)
- [The Pre-Assimilated](https://www.stnewhorizons.org/ai/jobs/borg_pre_assimilated.md) (`borg_pre_assimilated`): +300 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -1

## Modifiers

- **Planet Modifier:**
  - +600 Housing
  - +2000 Amenities
  - +100 Synapse Drone Borg Jobs
  - +100 Spawning Drone Borg Jobs
  - +100 Patrol Drone Borg Jobs
  - +100 Nanite Drone Jobs
  - +200% Immigration Pull
  - +200% Immigration Pull
  - +75% Pop Assembly Speed
- **Country Modifier:**
  - +2 Leader Capacity
- **Triggered Planet Modifier:**
  - **Potential:**
    - **The planet:**
      - Has Carrier Flag: Sth Has Unassimilated Pops
  - **Modifier:**
    - +300 Borg Pre Assimilated Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Is Assimilator Tech: **yes**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
