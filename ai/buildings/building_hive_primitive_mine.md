# Primitive Mine

- **Type:** Building
- **ID:** `building_hive_primitive_mine`
- **Listed in:** [Buildings > Resource](https://www.stnewhorizons.org/ai/buildings/groups/resource.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_hive_primitive_mine](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_hive_primitive_mine)

## Properties

- **Category:** Resource (`resource`)
- **Capital building:** No
- **Can be built:** No
- **Can be demolished:** Yes
- **Building sets:** `pre_ftl`
- **Icon:** `building_primitive_mine`
- **File:** `11_primitive_buildings.txt`

## Description

Primitive mining tunnels that snake through the ground.

## Prerequisites

No technology required.

## Jobs provided (2)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Mining Drone](https://www.stnewhorizons.org/ai/jobs/primitive_hive_miner.md) (`primitive_hive_miner`): +200 (planet modifier)
- [Mining Drone](https://www.stnewhorizons.org/ai/jobs/primitive_hive_miner.md) (`primitive_hive_miner`): +800 (triggered planet modifier, only while its condition is met)

## Modifiers

- **Planet Modifier:**
  - +200 Primitive Hive Miner Jobs
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Is a Lithoid empire
  - +800 Primitive Hive Miner Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Is a primitive civilization
  - Is a Hive Mind
  - Country flag *"steam_age"* is set OR Country flag *"machine_age"* is set OR Country flag *"industrial_age"* is set OR Country flag *"atomic_age"* is set OR Country flag *"early_space_age"* is set

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
