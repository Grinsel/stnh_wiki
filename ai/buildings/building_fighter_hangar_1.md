# Fighter Hangar

- **Type:** Building
- **ID:** `building_fighter_hangar_1`
- **Listed in:** [Buildings > Army](https://www.stnewhorizons.org/ai/buildings/groups/army.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_fighter_hangar_1](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_fighter_hangar_1)

## Properties

- **Category:** Army (`army`)
- **Build Time:** 480 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `fortress`
- **Icon:** `building_planetary_shield_5`
- **File:** `STH_buildings.txt`

## Description

Military Facility Hidden hangars are located across the planet containing sub orbital fighters that are capable of engaging invading troops. This building will spawn 1 powerful defensive army unit per year automatically during peacetime, up to a maximum of 5 units. This building is equivalent to a level 1 Military Facility.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Mobile Air Defenses](https://www.stnewhorizons.org/ai/tech/tech_engineering_02925.md) (`tech_engineering_02925`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +500 Minerals
- **Upkeep:**
  - +1 Alloys
  - +5 Trained Officers

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Technician Drone](https://www.stnewhorizons.org/ai/jobs/technician_drone.md) (`technician_drone`): +100 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Alloys](https://www.stnewhorizons.org/ai/resources/alloys.md) (`alloys`) -1, [Trained Officers](https://www.stnewhorizons.org/ai/resources/sr_crew.md) (`sr_crew`) -5

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Has a drone authority
  - **Modifier:**
    - +100 Technician Drone Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Is Assimilator Tech: **no**
- **Not all of these:**
  - Is Voth Ark Or City Ship: **yes**
  - **The planet:**
    - Has Carrier Flag: Sol Mars
- **Not:** Has active modifier **Demilitarised Planet**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
