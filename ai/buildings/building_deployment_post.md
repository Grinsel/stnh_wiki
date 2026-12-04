# Deployment Post

- **Type:** Building
- **ID:** `building_deployment_post`
- **Listed in:** [Buildings > Government](https://www.stnewhorizons.org/ai/buildings/groups/government.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_deployment_post](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_deployment_post)

## Properties

- **Category:** Government (`government`)
- **Capital building:** Yes
- **Can be built:** No
- **Can be demolished:** No
- **Building sets:** `government`
- **Icon:** `building_deployment_post`
- **File:** `STH_capital_buildings.txt`

## Description

Capitol Building A set of prefabricated units, power supplies and fortifications are all that stands for the central hub of processing power here. Buildings nearby will, without doubt, receive positive benefits from being so close to the administrative centre of the colony. This building is equivalent to a level 1 Capital Facility.

## Prerequisites

No technology required.

## Upgrades To

- [Administrative Array](https://www.stnewhorizons.org/ai/buildings/building_machine_capital_2.md) (`building_machine_capital_2`)

## Upgrade chain (5 levels)

1. [Deployment Post](https://www.stnewhorizons.org/ai/buildings/building_deployment_post.md) (`building_deployment_post`) (this building)
2. [Administrative Array](https://www.stnewhorizons.org/ai/buildings/building_machine_capital_2.md) (`building_machine_capital_2`)
3. [Regional Node](https://www.stnewhorizons.org/ai/buildings/building_machine_capital_3.md) (`building_machine_capital_3`)
4. [Central Processor](https://www.stnewhorizons.org/ai/buildings/building_machine_capital_4.md) (`building_machine_capital_4`)
5. [Primary Nexus](https://www.stnewhorizons.org/ai/buildings/building_machine_capital_5.md) (`building_machine_capital_5`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Upkeep:**
  - +1 Energy Credits

## Jobs provided (3)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Coordinator](https://www.stnewhorizons.org/ai/jobs/coordinator.md) (`coordinator`): +100 (planet modifier)
- [Replicator](https://www.stnewhorizons.org/ai/jobs/replicator.md) (`replicator`): +100 (planet modifier)
- [Warrior Drone](https://www.stnewhorizons.org/ai/jobs/warrior_drone.md) (`warrior_drone`): +100 (planet modifier)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -1

## Modifiers

- **Planet Modifier:**
  - +600 Housing
  - +1500 Amenities
  - +100 \[coordinator.GetName\] Jobs
  - +100 Replicator Jobs
  - +100 Warrior Drone Jobs
  - +1 Branch Office Target Max Buildings Add
  - +75% Pop Assembly Speed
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

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
