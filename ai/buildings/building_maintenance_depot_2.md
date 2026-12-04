# Maintenance Station

- **Type:** Building
- **ID:** `building_maintenance_depot_2`
- **Listed in:** [Buildings > Amenity](https://www.stnewhorizons.org/ai/buildings/groups/amenity.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_maintenance_depot_2](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_maintenance_depot_2)

## Properties

- **Category:** Amenity (`amenity`)
- **Build Time:** 240 days
- **Capital building:** No
- **Can be built:** No
- **Can be demolished:** Yes
- **Building sets:** `urban`, `factory`, `industrial`
- **Icon:** `building_maintenance_depot`
- **File:** `STH_buildings.txt`

## Description

Amenity Building Equipped with automated subsystems, the maintenance station allows for a central control hub where maintenance can be coordinated. This building is equivalent to a level 2 Amenity Building.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Dynamic Infrastructure](https://www.stnewhorizons.org/ai/tech/tech_engineering_13045.md) (`tech_engineering_13045`)

## Upgrades To

- [Maintenance Complex](https://www.stnewhorizons.org/ai/buildings/building_maintenance_depot_3.md) (`building_maintenance_depot_3`)

## Upgraded from

- [Maintenance Depot](https://www.stnewhorizons.org/ai/buildings/building_maintenance_depot_1.md) (`building_maintenance_depot_1`)

## Upgrade chain (3 levels)

1. [Maintenance Depot](https://www.stnewhorizons.org/ai/buildings/building_maintenance_depot_1.md) (`building_maintenance_depot_1`)
2. [Maintenance Station](https://www.stnewhorizons.org/ai/buildings/building_maintenance_depot_2.md) (`building_maintenance_depot_2`) (this building)
3. [Maintenance Complex](https://www.stnewhorizons.org/ai/buildings/building_maintenance_depot_3.md) (`building_maintenance_depot_3`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +300 Minerals
- **Upkeep:**
  - +2 Energy Credits

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Custodian Drone](https://www.stnewhorizons.org/ai/jobs/maintenance_drone_robot.md) (`maintenance_drone_robot`): +400 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -2

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Is Robot Country: **yes**
  - **Modifier:**
    - +400 Maintenance Drone Robot Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Has Synthetic Drone Authority: **yes**

## Allow

Conditions that must be met to build it (`allow`):

- This building requires having at least a level 2 capital facility to support it.: **yes**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
