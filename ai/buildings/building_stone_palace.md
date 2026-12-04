# Stone Palaces

- **Type:** Building
- **ID:** `building_stone_palace`
- **Listed in:** [Buildings > Government](https://www.stnewhorizons.org/ai/buildings/groups/government.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_stone_palace](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_stone_palace)

## Properties

- **Category:** Government (`government`)
- **Capital building:** Yes
- **Can be built:** No
- **Can be demolished:** Yes
- **Building sets:** `pre_ftl`
- **Icon:** `building_stone_palace`
- **File:** `11_primitive_buildings.txt`

## Description

Primitive palaces built out of stone, where the local ruling elite resides.

## Prerequisites

No technology required.

## Jobs provided (3)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Feudal Noble](https://www.stnewhorizons.org/ai/jobs/primitive_noble.md) (`primitive_noble`): +100 (planet modifier)
- [Warrior](https://www.stnewhorizons.org/ai/jobs/primitive_warrior.md) (`primitive_warrior`): +100 (planet modifier)
- [Farmer](https://www.stnewhorizons.org/ai/jobs/primitive_farmer.md) (`primitive_farmer`): +100 (planet modifier)

## Modifiers

- **Planet Modifier:**
  - +100 Primitive Noble Jobs
  - +100 Primitive Warrior Jobs
  - +100 Primitive Farmer Jobs
  - +200 Housing
  - +2500 Amenities
  - -10 Crime

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Is a primitive civilization
  - **Any one of:**
    - Country flag *"bronze_age"* is set
    - Country flag *"iron_age"* is set
    - Country flag *"late_medieval_age"* is set
    - Country flag *"renaissance_age"* is set
    - Country flag *"steam_age"* is set
    - Country flag *"warpcapable_age"* is set

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
