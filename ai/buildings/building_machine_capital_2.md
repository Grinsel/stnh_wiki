# Administrative Array

- **Type:** Building
- **ID:** `building_machine_capital_2`
- **Listed in:** [Buildings > Government](https://www.stnewhorizons.org/ai/buildings/groups/government.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_machine_capital_2](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_machine_capital_2)

## Properties

- **Category:** Government (`government`)
- **Build Time:** 360 days
- **Capital building:** Yes
- **Can be built:** No
- **Can be demolished:** No
- **Building sets:** `government`
- **Icon:** `building_capital`
- **File:** `STH_capital_buildings.txt`

## Description

Capitol Building As the colony grows, more resources can be spent on an administrative array, which can link multiple production and research sites together, resulting in a higher processing throughput from autonomous units. This building is equivalent to a level 2 Capital Facility.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Planetary Government](https://www.stnewhorizons.org/ai/tech/tech_planetary_government.md) (`tech_planetary_government`)

## Upgrades To

- [Regional Node](https://www.stnewhorizons.org/ai/buildings/building_machine_capital_3.md) (`building_machine_capital_3`)

## Upgraded from

- [Deployment Post](https://www.stnewhorizons.org/ai/buildings/building_deployment_post.md) (`building_deployment_post`)

## Upgrade chain (5 levels)

1. [Deployment Post](https://www.stnewhorizons.org/ai/buildings/building_deployment_post.md) (`building_deployment_post`)
2. [Administrative Array](https://www.stnewhorizons.org/ai/buildings/building_machine_capital_2.md) (`building_machine_capital_2`) (this building)
3. [Regional Node](https://www.stnewhorizons.org/ai/buildings/building_machine_capital_3.md) (`building_machine_capital_3`)
4. [Central Processor](https://www.stnewhorizons.org/ai/buildings/building_machine_capital_4.md) (`building_machine_capital_4`)
5. [Primary Nexus](https://www.stnewhorizons.org/ai/buildings/building_machine_capital_5.md) (`building_machine_capital_5`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +250 Minerals
- **Upkeep:**
  - +2 Energy Credits

## Jobs provided (3)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Coordinator](https://www.stnewhorizons.org/ai/jobs/coordinator.md) (`coordinator`): +200 (planet modifier)
- [Replicator](https://www.stnewhorizons.org/ai/jobs/replicator.md) (`replicator`): +100 (planet modifier)
- [Warrior Drone](https://www.stnewhorizons.org/ai/jobs/warrior_drone.md) (`warrior_drone`): +200 (planet modifier)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -2

## Modifiers

- **Planet Modifier:**
  - +1200 Housing
  - +3000 Amenities
  - +200 \[coordinator.GetName\] Jobs
  - +100 Replicator Jobs
  - +200 Warrior Drone Jobs
  - +1 Defense Armies
  - +2 Branch Office Target Max Buildings Add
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

- Sapient Pops $OPERATION$ $NUM|Y$: at least 500

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
