# Primitive Dwellings

- **Type:** Building
- **ID:** `building_primitive_dwellings`
- **Listed in:** [Buildings > Amenity](https://www.stnewhorizons.org/ai/buildings/groups/amenity.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_primitive_dwellings](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_primitive_dwellings)

## Properties

- **Category:** Amenity (`amenity`)
- **Capital building:** No
- **Can be built:** No
- **Can be demolished:** Yes
- **Building sets:** `pre_ftl`, `government`, `urban`, `food`
- **Icon:** `building_primitive_dwellings`
- **File:** `11_primitive_buildings.txt`

## Description

These small buildings provide a minimal amount of shelter, but they keep out the worst of the elements.

## Prerequisites

No technology required.

## Modifiers

- **Planet Modifier:**
  - +400 Housing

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

## AI weight

How strongly the AI prefers to build it:

- Base priority: 1
- **More likely (x3)** if
  - Free housing: fewer than 0

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
