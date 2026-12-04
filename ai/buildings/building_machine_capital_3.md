# Regional Node

- **Type:** Building
- **ID:** `building_machine_capital_3`
- **Listed in:** [Buildings > Government](groups/government.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_machine_capital_3](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_machine_capital_3)

## Properties

- **Category:** Government (`government`)
- **Build Time:** 480 days
- **Capital building:** Yes
- **Can be built:** No
- **Can be demolished:** No
- **Building sets:** `government`
- **Icon:** `building_major_capital`
- **File:** `STH_capital_buildings.txt`

## Description

Capitol Building Full continent spanning administrative processors are now brought online, resulting in a large throughput of information from autonomous units. This building is equivalent to a level 3 Capital Facility.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Streamlined Planetary Bureaucracy](../tech/tech_society_21201.md) (`tech_society_21201`)

## Upgrades To

- [Central Processor](building_machine_capital_4.md) (`building_machine_capital_4`)

## Upgraded from

- [Administrative Array](building_machine_capital_2.md) (`building_machine_capital_2`)

## Upgrade chain (5 levels)

1. [Deployment Post](building_deployment_post.md) (`building_deployment_post`)
2. [Administrative Array](building_machine_capital_2.md) (`building_machine_capital_2`)
3. [Regional Node](building_machine_capital_3.md) (`building_machine_capital_3`) (this building)
4. [Central Processor](building_machine_capital_4.md) (`building_machine_capital_4`)
5. [Primary Nexus](building_machine_capital_5.md) (`building_machine_capital_5`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +500 Minerals
- **Upkeep:**
  - +3 Energy Credits

## Jobs provided (4)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Coordinator](../jobs/coordinator.md) (`coordinator`): +200 (planet modifier)
- [Replicator](../jobs/replicator.md) (`replicator`): +100 (planet modifier)
- [Patrol Drone](../jobs/patrol_drone.md) (`patrol_drone`): +100 (planet modifier)
- [Warrior Drone](../jobs/warrior_drone.md) (`warrior_drone`): +200 (planet modifier)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](../resources/energy.md) (`energy`) -3

## Modifiers

- **Planet Modifier:**
  - +1800 Housing
  - +4500 Amenities
  - +200 \[coordinator.GetName\] Jobs
  - +100 Replicator Jobs
  - +100 Patrol Drone Jobs
  - +200 Warrior Drone Jobs
  - +1 Defense Armies
  - +3 Branch Office Target Max Buildings Add
- **Country Modifier:**
  - +2 Leader Capacity
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Country flag *"sth_has_tech_society_16000"* is set
  - **Modifier:**
    - +1 Max Districts

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Is a Machine Empire

## Allow

Conditions that must be met to build it (`allow`):

- Sapient Pops $OPERATION$ $NUM|Y$: at least 1500

---

[Buildings index](index.md) | [All areas](../index.md)
