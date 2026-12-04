# Trellium Mine

- **Type:** Building
- **ID:** `building_trellium_mine_1`
- **Listed in:** [Buildings > Resource](https://www.stnewhorizons.org/ai/buildings/groups/resource.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_trellium_mine_1](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_trellium_mine_1)

## Properties

- **Category:** Resource (`resource`)
- **Build Time:** 120 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `mining`, `industrial`
- **Icon:** `building_dilithium_mine_1`
- **File:** `STH_buildings.txt`

## Description

Resource Building Whilst some forms of Trellium can be produced synthetically, the most useful forms are found in natural ore. Deep core mining allows the Trellium to be extracted from the ground and processed into a useable form. This building is equivalent to a level 1 Resource Building.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Trellium-D Distillation](https://www.stnewhorizons.org/ai/tech/tech_engineering_materials_1420.md) (`tech_engineering_materials_1420`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +200 Minerals
- **Upkeep:**
  - +1 Energy Credits
- **Produces:**
  - +1 Trellium-D

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Mining Drone](https://www.stnewhorizons.org/ai/jobs/mining_drone.md) (`mining_drone`): +100 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Trellium-D](https://www.stnewhorizons.org/ai/resources/sr_trellium.md) (`sr_trellium`) +1
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -1
- **Modifies resources (1):**
  - -10% Output of [Food](https://www.stnewhorizons.org/ai/resources/food.md) (`food`) (`planet_farmers_food_produces_mult`, planet modifier)

## Modifiers

- **Planet Modifier:**
  - -10% Food from Farmers
  - -0.1 Biological Pop Happiness
  - -0.1 Habitability
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Has a drone authority
  - **Modifier:**
    - +100 Mining Drone Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Is Borg Empire: **no**
- Has deposit **Impure Trellium Deposits**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
