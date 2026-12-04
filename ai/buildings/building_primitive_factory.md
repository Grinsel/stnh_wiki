# Basic Factories

- **Type:** Building
- **ID:** `building_primitive_factory`
- **Listed in:** [Buildings > Manufacturing](https://www.stnewhorizons.org/ai/buildings/groups/manufacturing.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_primitive_factory](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_primitive_factory)

## Properties

- **Category:** Manufacturing (`manufacturing`)
- **Capital building:** No
- **Can be built:** No
- **Can be demolished:** Yes
- **Building sets:** `pre_ftl`
- **Icon:** `building_primitive_factory`
- **File:** `11_primitive_buildings.txt`

## Description

Primitive, inefficient factories spewing pollution while producing goods.

## Prerequisites

No technology required.

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Manufacturers](https://www.stnewhorizons.org/ai/jobs/primitive_laborer.md) (`primitive_laborer`): +200 (planet modifier)

## Modifiers

- **Planet Modifier:**
  - +200 Primitive Laborer Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Is a primitive civilization
  - **Any one of:**
    - Country flag *"steam_age"* is set
    - Country flag *"machine_age"* is set
    - Country flag *"industrial_age"* is set
    - Country flag *"atomic_age"* is set
    - Country flag *"early_space_age"* is set
    - Country flag *"warpcapable_age"* is set

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
