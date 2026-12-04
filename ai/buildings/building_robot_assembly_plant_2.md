# APU Construction Platform

- **Type:** Building
- **ID:** `building_robot_assembly_plant_2`
- **Listed in:** [Buildings > Pop Assembly](https://www.stnewhorizons.org/ai/buildings/groups/pop-assembly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_robot_assembly_plant_2](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_robot_assembly_plant_2)

## Properties

- **Category:** Pop Assembly (`pop_assembly`)
- **Build Time:** 240 days
- **Capital building:** No
- **Can be built:** No
- **Can be demolished:** Yes
- **Building sets:** `government`, `fortress`, `unity`
- **Icon:** `building_robot_assembly_plant`
- **File:** `STH_buildings.txt`

## Description

Population Assembly A dedicated construction platform designed entirely to facilitate the assembly of new Automated Personnel Units. This building is equivalent to a level 2 Population Assembly.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Chromodynamic Power Cell](https://www.stnewhorizons.org/ai/tech/tech_society_12738.md) (`tech_society_12738`)

## Upgrades To

- [Robot Assembly Plant](https://www.stnewhorizons.org/ai/buildings/building_robot_assembly_plant_3.md) (`building_robot_assembly_plant_3`)

## Upgraded from

- [Assembly Yard](https://www.stnewhorizons.org/ai/buildings/building_robot_assembly_plant_1.md) (`building_robot_assembly_plant_1`)

## Upgrade chain (4 levels)

1. [Assembly Yard](https://www.stnewhorizons.org/ai/buildings/building_robot_assembly_plant_1.md) (`building_robot_assembly_plant_1`)
2. [APU Construction Platform](https://www.stnewhorizons.org/ai/buildings/building_robot_assembly_plant_2.md) (`building_robot_assembly_plant_2`) (this building)
3. [Robot Assembly Plant](https://www.stnewhorizons.org/ai/buildings/building_robot_assembly_plant_3.md) (`building_robot_assembly_plant_3`)
4. [Main Assembly Complex](https://www.stnewhorizons.org/ai/buildings/building_robot_assembly_plant_4.md) (`building_robot_assembly_plant_4`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +350 Minerals
  - +50 Supplies
- **Upkeep:**
  - +2.5 Energy Credits

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Replicator](https://www.stnewhorizons.org/ai/jobs/replicator.md) (`replicator`): +200 (planet modifier)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -2.5

## Modifiers

- **Planet Modifier:**
  - +200 Replicator Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **Any one of:**
  - **The owner:**
    - Is player-controlled
  - **Not:** assembling_species exists
  - **Assembling Species:**
    - Is Robotic Species: **yes**

## Allow

Conditions that must be met to build it (`allow`):

- This building requires having a level 3 capital facility to support it.: **yes**
- **Hidden Trigger:**
  - **Any one of:**
    - **The owner:**
      - Is player-controlled
    - **Not all of these:**
      - +0 Free District Slots
      - Free Building Slots: at most 1
      - Free housing: at most 0
      - Free jobs: at most 0

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
