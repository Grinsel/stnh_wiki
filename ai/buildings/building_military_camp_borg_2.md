# Planetary Defense Node

- **Type:** Building
- **ID:** `building_military_camp_borg_2`
- **Listed in:** [Buildings > Army](groups/army.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_military_camp_borg_2](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_military_camp_borg_2)

## Properties

- **Category:** Army (`army`)
- **Build Time:** 240 days
- **Capital building:** No
- **Can be built:** No
- **Can be demolished:** Yes
- **Building sets:** `fortress`, `research`
- **Icon:** `building_military_camp_borg_2`
- **File:** `STH_buildings.txt`

## Description

Military Facility Large shield generators mixed with active sensors and forcefield projectors to allow this node to stand as a heavily armoured position. This building is equivalent to a level 2 Military Facility.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Modular Cybernetic Limbs](../tech/tech_society_statecraft_1765.md) (`tech_society_statecraft_1765`)

## Upgrades To

- [System Defense Node](building_military_camp_borg_3.md) (`building_military_camp_borg_3`)

## Upgraded from

- [Local Defense Node](building_military_camp_borg_1.md) (`building_military_camp_borg_1`)

## Upgrade chain (4 levels)

1. [Local Defense Node](building_military_camp_borg_1.md) (`building_military_camp_borg_1`)
2. [Planetary Defense Node](building_military_camp_borg_2.md) (`building_military_camp_borg_2`) (this building)
3. [System Defense Node](building_military_camp_borg_3.md) (`building_military_camp_borg_3`)
4. [Sector Defense Node](building_military_camp_borg_4.md) (`building_military_camp_borg_4`)

## Resources

Cost to build, upkeep and production:

- Category: Fortresses
- **Cost:**
  - +300 Minerals
- **Upkeep:**
  - +2.5 Energy Credits
- **Produces:**
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Has Active Tradition: Geometric Self-Assembly Algorithms
  - +3 Unity

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Warrior Drone](../jobs/warrior_drone.md) (`warrior_drone`): +300 (planet modifier)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](../resources/unity.md) (`unity`) +3
- **Upkeep:** [Energy Credits](../resources/energy.md) (`energy`) -2.5

## Modifiers

- **Planet Modifier:**
  - +300 Warrior Drone Jobs
- **Country Modifier:**
  - +25 Naval Capacity

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Is Assimilator Tech: **yes**
- Is Voth Ark Or City Ship: **no**

---

[Buildings index](index.md) | [All areas](../index.md)
