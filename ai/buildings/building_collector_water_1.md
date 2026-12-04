# Water-Ice Collector

- **Type:** Building
- **ID:** `building_collector_water_1`
- **Listed in:** [Buildings > Resource](https://www.stnewhorizons.org/ai/buildings/groups/resource.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_collector_water_1](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_collector_water_1)

## Properties

- **Category:** Resource (`resource`)
- **Build Time:** 120 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `industrial`, `mining`, `factory`
- **Icon:** `building_collector_ice`
- **File:** `STH_buildings.txt`

## Description

Resource Building Deep-core ice extractors enable water-ice cores from deep under the ground to be extracted, showing the layout and history of the land under the ice and providing rare early planetary materials. This building requires a specific deposit on a planet to be able to be built. This building is equivalent to a level 1 Resource Building.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Xenobiology](https://www.stnewhorizons.org/ai/tech/tech_society_xenobiology_441.md) (`tech_society_xenobiology_441`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +200 Minerals
- **Upkeep:**
  - +1 Energy Credits
- **Produces:**
  - +20 Water-Ice

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Custodian Drone](https://www.stnewhorizons.org/ai/jobs/maintenance_drone_robot.md) (`maintenance_drone_robot`): +100 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Water-Ice](https://www.stnewhorizons.org/ai/resources/sr_water.md) (`sr_water`) +20
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -1

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Is Robot Country: **yes**
  - **Modifier:**
    - +100 Maintenance Drone Robot Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Is Any Mechanical Empire: **no**
- Has deposit **Ice Field** OR Has deposit **Ice Caps**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
