# Maintenance Depot

- **Type:** Building
- **ID:** `building_maintenance_depot_1`
- **Listed in:** [Buildings > Amenity](https://www.stnewhorizons.org/ai/buildings/groups/amenity.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_maintenance_depot_1](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_maintenance_depot_1)

## Properties

- **Category:** Amenity (`amenity`)
- **Build Time:** 120 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `urban`, `factory`, `industrial`
- **Icon:** `building_maintenance_depot`
- **File:** `STH_buildings.txt`

## Description

Amenity Building Workshops where maintenance of machinery and structures is planned, managed, and executed. This building is equivalent to a level 1 Amenity Building.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Industrial Hive](https://www.stnewhorizons.org/ai/tech/tech_engineering_13044.md) (`tech_engineering_13044`)

## Upgrades To

- [Maintenance Station](https://www.stnewhorizons.org/ai/buildings/building_maintenance_depot_2.md) (`building_maintenance_depot_2`)

## Upgrade chain (3 levels)

1. [Maintenance Depot](https://www.stnewhorizons.org/ai/buildings/building_maintenance_depot_1.md) (`building_maintenance_depot_1`) (this building)
2. [Maintenance Station](https://www.stnewhorizons.org/ai/buildings/building_maintenance_depot_2.md) (`building_maintenance_depot_2`)
3. [Maintenance Complex](https://www.stnewhorizons.org/ai/buildings/building_maintenance_depot_3.md) (`building_maintenance_depot_3`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +200 Minerals
- **Upkeep:**
  - +1 Energy Credits

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Custodian Drone](https://www.stnewhorizons.org/ai/jobs/maintenance_drone_robot.md) (`maintenance_drone_robot`): +200 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -1

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Is Robot Country: **yes**
  - **Modifier:**
    - +200 Maintenance Drone Robot Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Has Synthetic Drone Authority: **yes**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
