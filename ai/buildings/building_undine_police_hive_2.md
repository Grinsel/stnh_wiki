# Hive Order Node

- **Type:** Building
- **ID:** `building_undine_police_hive_2`
- **Listed in:** [Buildings > Government](groups/government.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_undine_police_hive_2](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_undine_police_hive_2)

## Properties

- **Category:** Government (`government`)
- **Build Time:** 180 days
- **Capital building:** No
- **Can be built:** No
- **Can be demolished:** Yes
- **Building sets:** `government`, `fortress`
- **Icon:** `building_undine_police_2`
- **File:** `STH_buildings.txt`

## Description

Law Enforcement Facility Balancing the cohesion of the multiple minds takes careful coordination to ensure errant individuals to do corrupt the wider group. This building is equivalent to a level 2 Law Enforcement Facility.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Multithreaded Processing Algorithms](../tech/tech_society_12704.md) (`tech_society_12704`)

## Upgrades To

- [Hive Order Segment](building_undine_police_hive_3.md) (`building_undine_police_hive_3`)

## Upgraded from

- [Hive Order Depot](building_undine_police_hive_1.md) (`building_undine_police_hive_1`)

## Upgrade chain (4 levels)

1. [Hive Order Depot](building_undine_police_hive_1.md) (`building_undine_police_hive_1`)
2. [Hive Order Node](building_undine_police_hive_2.md) (`building_undine_police_hive_2`) (this building)
3. [Hive Order Segment](building_undine_police_hive_3.md) (`building_undine_police_hive_3`)
4. [Hive Order Complex](building_undine_police_hive_4.md) (`building_undine_police_hive_4`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +400 Minerals
- **Upkeep:**
  - +2.5 Energy Credits

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Order Drone](../jobs/patrol_drone_undine.md) (`patrol_drone_undine`): +400 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](../resources/energy.md) (`energy`) -2.5

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Is Undine Empire: **yes**
  - **Modifier:**
    - +400 Patrol Drone Undine Jobs
    - -30 Crime

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Is Undine Empire: **yes**

## Allow

Conditions that must be met to build it (`allow`):

- This building requires having a level 3 capital facility to support it.: **yes**

---

[Buildings index](index.md) | [All areas](../index.md)
