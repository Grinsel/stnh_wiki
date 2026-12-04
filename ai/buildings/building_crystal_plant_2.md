# Gamma-Radiation Synthetic Dilithium Manufactury

- **Type:** Building
- **ID:** `building_crystal_plant_2`
- **Listed in:** [Buildings > Manufacturing](https://www.stnewhorizons.org/ai/buildings/groups/manufacturing.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_crystal_plant_2](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_crystal_plant_2)

## Properties

- **Category:** Manufacturing (`manufacturing`)
- **Build Time:** 240 days
- **Capital building:** No
- **Can be built:** No
- **Can be demolished:** Yes
- **Building sets:** `mining`, `industrial`
- **Icon:** `building_dilithium_refinery_2`
- **File:** `STH_buildings.txt`

## Description

Manufacturing Building New manufacturing techniques enable the mass production of synthetic dilithium crystals that are free from the impurities found in earlier models. This building is equivalent to a level 2 Manufacturing Building.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Dilithium Crystals Reamplification](https://www.stnewhorizons.org/ai/tech/tech_engineering_13027.md) (`tech_engineering_13027`)

## Upgrades To

- [Piezoelectric Synthetic Dilithium Manufactury](https://www.stnewhorizons.org/ai/buildings/building_crystal_plant_3.md) (`building_crystal_plant_3`)

## Upgraded from

- [Primitive Synthetic Dilithium Manufactury](https://www.stnewhorizons.org/ai/buildings/building_crystal_plant_1.md) (`building_crystal_plant_1`)

## Upgrade chain (3 levels)

1. [Primitive Synthetic Dilithium Manufactury](https://www.stnewhorizons.org/ai/buildings/building_crystal_plant_1.md) (`building_crystal_plant_1`)
2. [Gamma-Radiation Synthetic Dilithium Manufactury](https://www.stnewhorizons.org/ai/buildings/building_crystal_plant_2.md) (`building_crystal_plant_2`) (this building)
3. [Piezoelectric Synthetic Dilithium Manufactury](https://www.stnewhorizons.org/ai/buildings/building_crystal_plant_3.md) (`building_crystal_plant_3`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +400 Minerals
- **Upkeep:**
  - +13 Energy Credits
  - +10 Minerals
- **Produces:**
  - +10 Dilithium

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Custodian Drone](https://www.stnewhorizons.org/ai/jobs/maintenance_drone_robot.md) (`maintenance_drone_robot`): +100 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Dilithium](https://www.stnewhorizons.org/ai/resources/sr_dilithium.md) (`sr_dilithium`) +10
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -13, [Minerals](https://www.stnewhorizons.org/ai/resources/minerals.md) (`minerals`) -10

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
  - **Not:** Is Undine Empire:
- Is not the capital
- Non Standard Non Industrial Capitals: **no**

## Allow

Conditions that must be met to build it (`allow`):

- This building requires having at least a level 2 capital facility to support it.: **yes**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
